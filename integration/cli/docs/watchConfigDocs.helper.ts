import fs from "node:fs";
import ts from "typescript";
import assert from "node:assert/strict";
import { getSection } from "./helmValuesDocs.helper";

export const watchProcessorPath = "src/lib/processors/watch-processor.ts";
export const customizationDocsPath = "docs/user-guide/customization.md";

export type WatchSettingDoc = { name: string; defaultValue: number };
export type WatchSetting = { name: string; key: string };

export function getWatchConfigDocs(content: string): WatchSettingDoc[] {
  const section = getSection(content, "## Customizing Watch Configuration");
  const rows = section
    .split("\n")
    .map(line => line.trim())
    .filter(line => line.startsWith("|"));
  const [, , ...body] = rows;
  if (!body.length) throw new Error("Watch configuration documentation table is empty.");
  return body.map(row => {
    const [, field, , example] = row.split("|").map(cell => cell.trim());
    const name = field?.match(/^`(PEPR_\w+)`$/)?.[1];
    const defaultValue = example?.match(/default:\s*`"(\d+)"`/)?.[1];
    if (!name || defaultValue === undefined) {
      throw new Error(`Invalid watch configuration documentation row: ${row}`);
    }
    return { name, defaultValue: Number(defaultValue) };
  });
}

// Discover names/keys, never defaults, from the configuration actually passed to KFC.
// Only watchCfg is in scope: reconcile strategy is documented in its own table.
// No watchCfg environment settings are intentionally excluded.
export function getRuntimeWatchSettings(): WatchSetting[] {
  const source = ts.createSourceFile(
    watchProcessorPath,
    fs.readFileSync(watchProcessorPath, "utf-8"),
    ts.ScriptTarget.Latest,
    true,
  );
  const declarations = source.statements
    .filter(ts.isVariableStatement)
    .flatMap(statement => [...statement.declarationList.declarations]);
  const config = declarations.find(declaration => declaration.name.getText(source) === "watchCfg");
  if (!config?.initializer || !ts.isObjectLiteralExpression(config.initializer)) {
    throw new Error("Cannot discover watchCfg; update the watch documentation test discovery.");
  }
  return config.initializer.properties.map(property => {
    if (!ts.isPropertyAssignment(property)) {
      throw new Error(`Unsupported watchCfg property: ${property.getText(source)}`);
    }
    const names = new Set<string>();
    const visit = (node: ts.Node): void => {
      if (
        ts.isPropertyAccessExpression(node) &&
        node.expression.getText(source) === "process.env"
      ) {
        names.add(node.name.text);
      }
      ts.forEachChild(node, visit);
    };
    visit(property.initializer);
    if (names.size !== 1) {
      throw new Error(
        `Expected one environment setting for watchCfg.${property.name.getText(source)}`,
      );
    }
    return { name: [...names][0], key: property.name.getText(source) };
  });
}

export function assertWatchConfigParity(
  docs: WatchSettingDoc[],
  settings: WatchSetting[],
  defaults: Record<string, unknown>,
): void {
  const byName = (left: { name: string }, right: { name: string }): number =>
    left.name.localeCompare(right.name);
  const expected = settings.map(({ name, key }) => ({ name, defaultValue: defaults[key] }));
  assert.deepStrictEqual([...docs].sort(byName), expected.sort(byName));
}
