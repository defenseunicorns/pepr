import fs from "node:fs";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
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
const docs = getWatchConfigDocs(fs.readFileSync(customizationDocsPath, "utf-8"));
let defaults: WatchCfg;
beforeAll(async () => {
  defaults = await captureConfig();
});

async function captureConfig(overrides: Record<string, string> = {}): Promise<WatchCfg> {
  // watchCfg is initialized at module load. Clear ambient configuration before every import.
  for (const name of Object.keys(process.env)) {
    if (name.startsWith("PEPR_")) vi.stubEnv(name, undefined);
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

afterEach(() => vi.unstubAllEnvs());

describe("Watch configuration documentation", () => {
  it("matches supported runtime names and effective defaults in both directions", () => {
    assertWatchConfigParity(docs, settings, defaults);
  });

  it.each(docs)("passes the $name environment override to KFC", async doc => {
    const setting = settings.find(setting => setting.name === doc.name);
    expect(setting, `Unsupported documented watch setting: ${doc.name}`).toBeDefined();
    const override = doc.defaultValue + 17;
    const configured = await captureConfig({ [doc.name]: String(override) });
    expect(configured, `${doc.name} must change only watchCfg.${setting!.key}`).toStrictEqual({
      ...defaults,
      [setting!.key]: override,
    });
  });
});

// Negative cases use fixed fixtures so coordinated runtime/docs updates remain valid.
const fixture = `## Customizing Watch Configuration
| Field | Description | Example Values |
| --- | --- | --- |
| \`PEPR_RESYNC_DELAY_SECONDS\` | Resync delay | default: \`"5"\` |
`;
const fixtureDocs = getWatchConfigDocs(fixture);
const fixtureSettings = [{ name: "PEPR_RESYNC_DELAY_SECONDS", key: "resyncDelaySec" }];
const fixtureDefaults = { resyncDelaySec: 5 };

describe("Watch configuration parity regressions", () => {
  it.each([
    ["obsolete retry name", [{ ...fixtureDocs[0], name: "PEPR_RETRY_DELAY_SECONDS" }]],
    ["ten-second default", [{ ...fixtureDocs[0], defaultValue: 10 }]],
    ["missing", []],
    ["duplicate", [...fixtureDocs, ...fixtureDocs]],
    ["unsupported", [...fixtureDocs, { name: "PEPR_UNSUPPORTED", defaultValue: 5 }]],
  ])("identifies %s settings in its diff", (_label, rows) => {
    expect(() => assertWatchConfigParity(rows, fixtureSettings, fixtureDefaults)).toThrow("PEPR_");
  });
});

describe("Watch configuration table parsing", () => {
  it.each(["PEPR_KEEP_ALIVE_TIMEOUT_MS", "PEPR_RECONCILE_STRATEGY"])(
    "excludes %s from other customization tables",
    name => {
      expect(docs.map(doc => doc.name)).not.toContain(name);
    },
  );

  it.each([
    ["absent section", "", "Documentation section"],
    ["absent table", "## Customizing Watch Configuration\n", "table is empty"],
    [
      "unparseable default",
      fixture.replace('default: `"5"`', "default: unknown"),
      /Invalid watch configuration documentation row:.*PEPR_RESYNC_DELAY_SECONDS/,
    ],
  ])("rejects %s", (_label, input, error) => {
    expect(() => getWatchConfigDocs(input)).toThrow(error);
  });
});
