import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { prepareFactoryRecord } from "./factory-record.mjs";

function ledger(t) {
  const dir = mkdtempSync(join(tmpdir(), "factory-record-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return join(dir, "DEPLOYMENTS.md");
}

const row = "\n| 2026-11-01 | factory | 1 | tx | 2 | fee |\n";

test("preserve the repository ledger and group successive entries in a single table", t => {
  const file = ledger(t);
  const original = readFileSync(new URL("../DEPLOYMENTS.md", import.meta.url), "utf8");
  writeFileSync(file, original);
  prepareFactoryRecord(file)(row);
  const first = readFileSync(file, "utf8");
  assert.ok(first.startsWith(original));
  assert.ok(first.endsWith(row));
  prepareFactoryRecord(file)(row.replace("tx", "next"));
  assert.equal(readFileSync(file, "utf8"), first + row.replace("tx", "next").slice(1));
});

test("only create a missing ledger after success and never clobber a concurrent creator", t => {
  const file = ledger(t);
  const record = prepareFactoryRecord(file);
  prepareFactoryRecord(file)(row);
  assert.throws(() => record(row), { code: "EEXIST" });
  assert.match(readFileSync(file, "utf8"), /^# 배포 기록\n\n## 메인넷 .*\n\n\| 날짜 .+\n\|---.+\n\| 2026-11-01 .+\n$/);
});

test("unreadable or unrecognized ledgers stop before deployment", t => {
  const file = ledger(t);
  writeFileSync(file, "other document\n## 메인넷\n");
  assert.throws(() => prepareFactoryRecord(file), /DEPLOYMENTS.md/);
  assert.equal(readFileSync(file, "utf8"), "other document\n## 메인넷\n");
  rmSync(file);
  mkdirSync(file);
  assert.throws(() => prepareFactoryRecord(file), { code: "EISDIR" });
});

test("retain intervening edits and never recreate a deleted ledger", t => {
  const file = ledger(t);
  prepareFactoryRecord(file)(row);
  const record = prepareFactoryRecord(file);
  writeFileSync(file, "edited");
  assert.throws(() => record(row), /변경/);
  assert.equal(readFileSync(file, "utf8"), "edited");
  rmSync(file);
  assert.throws(() => record(row), { code: "ENOENT" });
});

test("a link must not redirect a record to a different document", t => {
  const file = ledger(t);
  writeFileSync(file, "# 배포 기록\n");
  symlinkSync(file, file + ".link");
  assert.throws(() => prepareFactoryRecord(file + ".link"), { code: "ELOOP" });
  assert.equal(readFileSync(file, "utf8"), "# 배포 기록\n");
});

test("a note after the last table starts a fresh table", t => {
  const file = ledger(t);
  prepareFactoryRecord(file)(row);
  const original = readFileSync(file, "utf8") + "\nmanual note\n";
  writeFileSync(file, original);
  prepareFactoryRecord(file)(row);
  const text = readFileSync(file, "utf8");
  assert.ok(text.startsWith(original));
  assert.match(text.slice(original.length), /\| 날짜 .*\n\|---.*\n\| 2026-11-01/);
});
