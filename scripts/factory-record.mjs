import { accessSync, appendFileSync, closeSync, constants, openSync, readFileSync } from "node:fs";
import { dirname } from "node:path";

const title = "# 배포 기록";
const table = `## 메인넷 (World Chain, chainId 480)

| 날짜 | 팩토리 | 블록 | tx | gasUsed | 비용 |
|---|---|---|---|---|---|`;

function withLedger(file, action) {
  const fd = openSync(file, constants.O_RDWR | constants.O_APPEND | constants.O_NOFOLLOW);
  try {
    return action(fd, readFileSync(fd, "utf8"));
  } finally {
    closeSync(fd);
  }
}

export function prepareFactoryRecord(file) {
  let original;
  try {
    original = withLedger(file, (_, text) => text);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    accessSync(dirname(file), constants.W_OK);
    return row => appendFileSync(file, title + "\n\n" + table + row, { flag: "wx" });
  }
  const text = original.replaceAll("\r\n", "\n");
  if (text.split("\n", 1)[0] !== title) {
    throw new Error("DEPLOYMENTS.md 제목이 올바르지 않아 기록을 중단합니다.");
  }
  const section = text.slice(text.lastIndexOf("\n## ") + 1).replace(/\n$/, "");
  const inTable = (section === table || section.startsWith(table + "\n")) &&
    section.slice(table.length).split("\n").slice(1).every(line => /^\|.*\|$/.test(line));
  const newline = original.endsWith("\n") ? "" : "\n";
  const prefix = newline + (inTable ? "" : "\n" + table + "\n");
  return row => withLedger(file, (fd, current) => {
    if (current !== original) {
      throw new Error("배포 도중 DEPLOYMENTS.md가 변경되었습니다. 기존 기록을 확인하세요.");
    }
    appendFileSync(fd, prefix + row.trimStart());
  });
}
