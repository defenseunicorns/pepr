// SPDX-License-Identifier: Apache-2.0
// SPDX-FileCopyrightText: 2023-Present The Pepr Authors

import { Assets } from "../../lib/assets/assets";
import { Command } from "commander";
import { Option } from "commander";
import { parseTimeout } from "../../lib/helpers";
import {
  determineRbacMode,
  determineModuleFormat,
  assignImage,
  createOutputDirectory,
  handleValidCapabilityNames,
  handleCustomImageBuild,
  validImagePullSecret,
  generateYamlAndWriteToDisk,
  fileExists,
} from "./build.helpers";
import { buildModule, BuildModuleReturn } from "./buildModule";
import Log from "../../lib/telemetry/logger";
import { isIPv6 } from "net";
import { resolve } from "path";
import { warnIfAdminRbac } from "../rbacModeWarning";

interface BuildOpts {
  customName?: string;
  customImage?: string;
  registryInfo?: string;
  registry?: string;
  rbacMode?: string;
  timeout?: number;
  embed: boolean;
  withPullSecret: string;
  zarf: string;
}

async function generateDeploymentAssets(
  buildResult: BuildModuleReturn,
  opts: BuildOpts,
  outputDir: string,
): Promise<Assets> {
  const { cfg, path } = buildResult;

  const image = assignImage({
    customImage: opts.customImage,
    registryInfo: opts.registryInfo,
    peprVersion: cfg.pepr.peprVersion,
    registry: opts.registry,
  });

  if (opts.timeout !== undefined) {
    cfg.pepr.webhookTimeout = opts.timeout;
  }

  if (opts.registryInfo !== undefined) {
    Log.info(`Including ${cfg.pepr.includedFiles.length} files in controller image.`);
    await handleCustomImageBuild(
      cfg.pepr.includedFiles,
      cfg.pepr.peprVersion,
      cfg.description,
      image,
    );
  }

  const assets = new Assets(
    {
      ...cfg.pepr,
      appVersion: cfg.version,
      description: cfg.description,
      alwaysIgnore: { namespaces: cfg.pepr.alwaysIgnore?.namespaces },
      rbacMode: determineRbacMode(opts, cfg),
    },
    path,
    opts.withPullSecret === "" ? [] : [opts.withPullSecret],
  );

  if (image !== "") assets.image = image;

  if (!validImagePullSecret(opts.withPullSecret)) {
    throw new Error("Invalid imagePullSecret. Please provide a valid name as defined in RFC 1123.");
  }

  handleValidCapabilityNames(assets.capabilities);
  await generateYamlAndWriteToDisk({
    uuid: cfg.pepr.uuid,
    outputDir,
    imagePullSecret: opts.withPullSecret,
    zarf: opts.zarf,
    assets,
  });

  return assets;
}

// Docker distribution/reference grammar (lowercase):
// - domainName: [a-z0-9] labels with internal hyphens, dot-separated
// - pathComponent: [a-z0-9]+ separated by ".", "_", "__", or one or more "-"
// - ipv6address: bracketed compressed/uncompressed IPv6 (no zone ID or IPv4-mapped)
// - splitDockerDomain: when a "/" is present and the first segment has no ".", no ":",
//   and is not "localhost", Docker treats it as a shorthand repository path component
//   rather than a registry hostname.
const DOMAIN_NAME_REGEX = /^[a-z0-9]+(?:-+[a-z0-9]+)*(?:\.[a-z0-9]+(?:-+[a-z0-9]+)*)*$/;
const PATH_COMPONENT_REGEX = /^[a-z0-9]+(?:(?:[._]|__|-+)[a-z0-9]+)*$/;
const IPV6_CHARS_REGEX = /^[a-f0-9:]+$/;
const PORT_REGEX = /^[0-9]+$/;

function isValidPort(port: string): boolean {
  if (!PORT_REGEX.test(port)) return false;
  const num = Number(port);
  return num >= 1 && num <= 65535;
}

function isValidBracketedHost(hostPart: string): boolean {
  const closeIdx = hostPart.indexOf("]");
  if (closeIdx === -1) return false;

  const ipv6 = hostPart.slice(1, closeIdx);
  const rest = hostPart.slice(closeIdx + 1);
  if (!IPV6_CHARS_REGEX.test(ipv6) || !isIPv6(ipv6)) return false;

  if (rest === "") return true;
  return rest.startsWith(":") && isValidPort(rest.slice(1));
}

function isValidHostPart(hostPart: string): boolean {
  if (hostPart.startsWith("[")) {
    return isValidBracketedHost(hostPart);
  }

  const [host, port, extra] = hostPart.split(":");
  if (extra !== undefined || (port !== undefined && !isValidPort(port))) return false;
  if (port === undefined && !host.includes(".") && host !== "localhost") return false;
  return DOMAIN_NAME_REGEX.test(host);
}

function isShorthandRepositoryPath(firstSegment: string, hasPath: boolean): boolean {
  return (
    hasPath &&
    !firstSegment.includes(".") &&
    !firstSegment.includes(":") &&
    firstSegment !== "localhost"
  );
}

function isValidRegistryInfo(value: string): boolean {
  if (!value || value !== value.toLowerCase()) return false;
  const [firstSegment, ...pathSegments] = value.split("/");
  const isValidFirstSegment = isShorthandRepositoryPath(firstSegment, pathSegments.length > 0)
    ? PATH_COMPONENT_REGEX.test(firstSegment)
    : isValidHostPart(firstSegment);

  return isValidFirstSegment && pathSegments.every(segment => PATH_COMPONENT_REGEX.test(segment));
}

export default function (program: Command): void {
  program
    .command("build")
    .description("Build a Pepr Module for deployment")
    .addOption(
      new Option("-M, --rbac-mode <mode>", "Override module config and set RBAC mode.").choices([
        "admin",
        "scoped",
      ]),
    )
    .addOption(
      new Option(
        "-I, --registry-info <registry[/namespace]>",
        "Provide the image registry (and optional namespace) for building and pushing a custom WASM container. Requires authentication. Conflicts with --custom-image and --registry. Builds and pushes `'<registry[/namespace]>/custom-pepr-controller:<current-version>'` (e.g. docker.io/myuser, localhost:5000).",
      ).conflicts(["customImage", "registry"]),
    )
    .option("-P, --with-pull-secret <name>", "Use image pull secret for controller Deployment.", "")
    .addOption(
      new Option(
        "-c, --custom-name <name>",
        "Set name for zarf component and service monitors in helm charts.",
      ),
    )
    .option(
      "-e, --entry-point <file>",
      "Specify the entry point file to build with. (default: pepr.ts)",
      fileExists,
    )
    .addOption(
      new Option(
        "-i, --custom-image <image>",
        "Specify a custom image with version for deployments. Conflicts with --registry-info and --registry. Example: 'docker.io/username/custom-pepr-controller:v1.0.0'",
      ).conflicts(["registryInfo", "registry"]),
    )
    .option(
      "-n, --no-embed",
      "Disable embedding of deployment files into output module. Useful when creating library modules intended solely for reuse/distribution via NPM.",
    )
    .option("-o, --output <directory>", "Set output directory.", "dist")
    .addOption(
      new Option(
        "-r, --registry <registry>",
        "Container registry: Choose container registry for deployment manifests. The 'Iron Bank' value is deprecated and will no longer be accepted in Pepr 3.0.0. Use --registry GitHub or omit --registry to use the default upstream image, or use --custom-image. Conflicts with --custom-image and --registry-info.",
      )
        .conflicts(["customImage", "registryInfo"])
        .choices(["GitHub", "Iron Bank"]),
    )
    .option(
      "-t, --timeout <seconds>",
      "How long the API server should wait for a webhook to respond before treating the call as a failure.",
      parseTimeout,
    )
    .addOption(
      new Option("-z, --zarf <manifest|chart>", "Set Zarf package type")
        .choices(["manifest", "chart"])
        .default("manifest"),
    )
    .action(async (opts, command: Command) => {
      if (opts.registryInfo !== undefined && !isValidRegistryInfo(opts.registryInfo)) {
        command.error(
          `error: option '-I, --registry-info <registry[/namespace]>' argument '${opts.registryInfo}' is invalid. Expected '<registry[/namespace]>' (e.g. docker.io/myuser, localhost:5000, registry.example.com).`,
        );
      }
      if (opts.registry === "Iron Bank") {
        Log.warn(
          "The 'Iron Bank' value for --registry (-r) is deprecated and will no longer be accepted in Pepr 3.0.0. Use --registry GitHub or omit --registry to use the default upstream image, or select an image with --custom-image <image>.",
        );
      }
      const outputDir = await createOutputDirectory(opts.output);
      const format = determineModuleFormat(resolve(process.cwd(), "package.json"));

      const buildModuleResult = await buildModule(outputDir, {
        entryPoint: opts.entryPoint,
        embed: opts.embed,
        format,
      });

      if (!buildModuleResult) {
        return;
      }

      const { path } = buildModuleResult;

      if (opts.customName) {
        process.env.PEPR_CUSTOM_BUILD_NAME = opts.customName;
      }

      if (!opts.embed) {
        Log.info(`Module built successfully at ${path}`);
        return;
      }

      warnIfAdminRbac(determineRbacMode(opts, buildModuleResult.cfg));
      await generateDeploymentAssets(buildModuleResult, opts, outputDir);
    });
}
