import fs from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { kind, type WatchCfg } from "kubernetes-fluent-client";
import { Event } from "../../../src/lib/enums";
import type { Binding } from "../../../src/lib/types";
import {
  assertWatchConfigParity,
  customizationDocsPath,
  getRuntimeWatchSettings,
  getWatchConfigDocs,
} from "./watchConfigDocs.helper";

const { watch } = vi.hoisted(() => ({ watch: vi.fn() }));
vi.mock("kubernetes-fluent-client", async importOriginal => ({
  ...(await importOriginal<typeof import("kubernetes-fluent-client")>()),
  K8s: vi.fn(() => ({ Watch: watch })),
}));
vi.mock("../../../src/lib/telemetry/logger", () => ({
  default: { debug: vi.fn(), error: vi.fn() },
}));
vi.mock("../../../src/lib/telemetry/metrics", () => ({ metricsCollector: {} }));

const settings = getRuntimeWatchSettings();
const content = fs.readFileSync(customizationDocsPath, "utf-8");
const docs = getWatchConfigDocs(content);

async function captureConfig(overrides: Record<string, string> = {}): Promise<WatchCfg> {
  // watchCfg is initialized at module load. Clear ambient configuration before every import.
  for (const name of Object.keys(process.env).filter(name => name.startsWith("PEPR_"))) {
    vi.stubEnv(name, undefined);
  }
  for (const [name, value] of Object.entries(overrides)) vi.stubEnv(name, value);
  vi.resetModules();
  watch
    .mockReset()
    .mockReturnValue({ events: { on: vi.fn() }, start: vi.fn().mockResolvedValue(undefined) });
  const { runBinding } = await import("../../../src/lib/processors/watch-processor.js");
  const binding: Binding = {
    model: kind.Pod,
    kind: { group: "", kind: "Pod", version: "v1" },
    filters: {
      annotations: {},
      deletionTimestamp: false,
      labels: {},
      name: "",
      namespaces: [],
      regexName: "",
      regexNamespaces: [],
    },
    event: Event.ANY,
  };
  await runBinding(binding, []);
  expect(watch).toHaveBeenCalledTimes(1);
  return { ...watch.mock.calls[0][1] };
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("Watch configuration documentation", () => {
  it("matches supported runtime names and effective defaults in both directions", async () => {
    assertWatchConfigParity(docs, settings, await captureConfig());
  });

  it.each(docs)("passes the $name environment override to KFC", async doc => {
    const setting = settings.find(setting => setting.name === doc.name);
    expect(setting, `Unsupported documented watch setting: ${doc.name}`).toBeDefined();
    const defaults = await captureConfig();
    const override = doc.defaultValue + 17;
    const configured = await captureConfig({ [doc.name]: String(override) });
    expect(configured, `${doc.name} must change only watchCfg.${setting!.key}`).toStrictEqual({
      ...defaults,
      [setting!.key]: override,
    });
  });

  it("rejects the obsolete retry name and identifies the missing resync setting", async () => {
    const stale = getWatchConfigDocs(
      content.replace("PEPR_RESYNC_DELAY_SECONDS", "PEPR_RETRY_DELAY_SECONDS"),
    );
    const defaults = await captureConfig();
    expect(() => assertWatchConfigParity(stale, settings, defaults)).toThrow(
      "Unsupported documented watch setting: PEPR_RETRY_DELAY_SECONDS",
    );
    expect(() => assertWatchConfigParity(stale, settings, defaults)).toThrow(
      "Missing documented watch setting: PEPR_RESYNC_DELAY_SECONDS",
    );
  });

  it("rejects the former ten-second resync default", async () => {
    const stale = getWatchConfigDocs(
      content
        .split("\n")
        .map(line =>
          line.includes("PEPR_RESYNC_DELAY_SECONDS") ? line.replace('"5"', '"10"') : line,
        )
        .join("\n"),
    );
    const defaults = await captureConfig();
    expect(() => assertWatchConfigParity(stale, settings, defaults)).toThrow(
      "PEPR_RESYNC_DELAY_SECONDS: documented default 10, runtime default 5",
    );
  });

  it("rejects missing and duplicate documentation rows", async () => {
    const defaults = await captureConfig();
    expect(() => assertWatchConfigParity(docs.slice(1), settings, defaults)).toThrow(
      `Missing documented watch setting: ${docs[0].name}`,
    );
    expect(() => assertWatchConfigParity([...docs, docs[0]], settings, defaults)).toThrow(
      `Duplicate watch setting: ${docs[0].name}`,
    );
  });
});

describe("Watch configuration table parsing", () => {
  it("stops before other customization tables", () => {
    expect(docs.map(doc => doc.name)).not.toContain("PEPR_KEEP_ALIVE_TIMEOUT_MS");
    expect(docs.map(doc => doc.name)).not.toContain("PEPR_RECONCILE_STRATEGY");
  });

  it("rejects a missing section", () => {
    expect(() => getWatchConfigDocs("")).toThrow("Documentation section");
  });

  it("rejects an empty table", () => {
    expect(() => getWatchConfigDocs("## Customizing Watch Configuration\n")).toThrow(
      "table is empty",
    );
  });

  it("identifies rows without a parseable default", () => {
    const malformed = content.replace('default: `"300"`', "default: unknown");
    expect(() => getWatchConfigDocs(malformed)).toThrow(
      /Invalid watch configuration documentation row:.*PEPR_LAST_SEEN_LIMIT_SECONDS/,
    );
  });
});
