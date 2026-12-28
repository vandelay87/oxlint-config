import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

interface Report {
  diagnostics: { code: string }[];
}

const oxlint = fileURLToPath(new URL("../node_modules/.bin/oxlint", import.meta.url));

const isReport = (value: unknown): value is Report =>
  typeof value === "object" &&
  value !== null &&
  "diagnostics" in value &&
  Array.isArray(value.diagnostics);

export const lint = (fixture: string, file: string): string[] => {
  const cwd = fileURLToPath(new URL(`fixtures/${fixture}/`, import.meta.url));
  const { stdout } = spawnSync(oxlint, ["-c", "layers.config.ts", "--format", "json", file], {
    cwd,
    encoding: "utf8",
  });
  const report: unknown = JSON.parse(stdout);
  if (!isReport(report)) {
    throw new Error(`Unexpected Oxlint output: ${stdout}`);
  }
  return report.diagnostics.map(({ code }) => code).toSorted();
};
