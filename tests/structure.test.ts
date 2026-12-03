import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const katasDir = fileURLToPath(new URL("../katas", import.meta.url));

const kataNames = readdirSync(katasDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

const KEBAB_CASE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// import x from "…", export … from "…", import "…", import("…")
const IMPORT_SPECIFIER =
  /(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)["']([^"']+)["']/g;

function tsFilesIn(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".ts"))
    .map((entry) => join(entry.parentPath, entry.name));
}

function isInside(child: string, parent: string): boolean {
  return child === parent || child.startsWith(parent + sep);
}

describe("katas/ structure", () => {
  it("finds at least one kata", () => {
    expect(kataNames.length).toBeGreaterThan(0);
  });

  it("names every kata folder in kebab-case", () => {
    const offenders = kataNames.filter((name) => !KEBAB_CASE.test(name));
    expect(offenders).toEqual([]);
  });

  it("gives every kata README.md, <name>.ts and <name>.test.ts", () => {
    const missing = kataNames.flatMap((name) =>
      ["README.md", `${name}.ts`, `${name}.test.ts`]
        .filter((file) => !existsSync(join(katasDir, name, file)))
        .map((file) => `${name}/${file}`),
    );
    expect(missing).toEqual([]);
  });

  it("never imports from another kata", () => {
    const offenders: string[] = [];
    for (const name of kataNames) {
      const kataDir = join(katasDir, name);
      for (const file of tsFilesIn(kataDir)) {
        const source = readFileSync(file, "utf8");
        for (const [, specifier] of source.matchAll(IMPORT_SPECIFIER)) {
          if (!specifier?.startsWith(".")) continue;
          const target = resolve(dirname(file), specifier);
          if (isInside(target, katasDir) && !isInside(target, kataDir)) {
            offenders.push(`${relative(katasDir, file)} -> ${specifier}`);
          }
        }
      }
    }
    expect(offenders).toEqual([]);
  });
});
