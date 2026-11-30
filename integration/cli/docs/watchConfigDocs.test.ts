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
const content = fs.readFileSync(customizationDocsPath, "utf-8");
const docs = getWatchConfigDocs(content);
let defaults: WatchCfg;
beforeAll(async () => {
  defaults = await captureConfig();
});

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
    [
      "obsolete retry name",
      fixture.replace("PEPR_RESYNC_DELAY_SECONDS", "PEPR_RETRY_DELAY_SECONDS"),
    ],
    ["ten-second default", fixture.replace('"5"', '"10"')],
  ])("rejects %s", (_label, stale) => {
    expect(() =>
      assertWatchConfigParity(getWatchConfigDocs(stale), fixtureSettings, fixtureDefaults),
    ).toThrow();
  });

  it.each([
    ["missing", []],
    ["duplicate", [...fixtureDocs, ...fixtureDocs]],
    ["unsupported", [...fixtureDocs, { name: "PEPR_UNSUPPORTED", defaultValue: 5 }]],
  ])("identifies %s settings in its diff", (_label, rows) => {
    expect(() => assertWatchConfigParity(rows, fixtureSettings, fixtureDefaults)).toThrow("PEPR_");
  });
});

describe("Watch configuration table parsing", () => {
  it("stops before other customization tables", () => {
    expect(docs.map(doc => doc.name)).not.toContain("PEPR_KEEP_ALIVE_TIMEOUT_MS");
    expect(docs.map(doc => doc.name)).not.toContain("PEPR_RECONCILE_STRATEGY");
  });

  it.each([
    ["", "Documentation section"],
    ["## Customizing Watch Configuration\n", "table is empty"],
  ])("rejects an absent section or table: %s", (invalid, error) => {
    expect(() => getWatchConfigDocs(invalid)).toThrow(error);
  });

  it("identifies rows without a parseable default", () => {
    const malformed = fixture.replace('default: `"5"`', "default: unknown");
    expect(() => getWatchConfigDocs(malformed)).toThrow(
      /Invalid watch configuration documentation row:.*PEPR_RESYNC_DELAY_SECONDS/,
    );
  });
});
