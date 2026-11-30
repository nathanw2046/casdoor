import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import * as XLSX from "xlsx";
import {importKey, prepareImport} from "../src/components/crud/xlsx-import.ts";

const columns = ["组织#owner", "名称#name", "显示名称#display_name", "Parent id#parent_id", "已启用#is_enabled"];
function workbook(rows: unknown[][]) {
  const book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(book, XLSX.utils.aoa_to_sheet(rows), "Sheet1");
  return book;
}

test("raw headers preview arrays, false, zero and original English text", () => {
  const book = workbook([["owner", "name", "display_name", "is_enabled", "properties"],
    ["adventureworks-demo", "dept-001", "Research and Development", false, '{"sourceId":0}']]);
  const result = prepareImport(book, columns);
  assert.equal(result.headersChanged, false);
  assert.equal(result.rows[0][importKey(columns[2])], "Research and Development");
  assert.equal(result.rows[0].isenabled, false);
  assert.equal(result.rows[0].properties, '{"sourceId":0}');
});

test("legacy translated headers are normalized in the actual uploaded workbook", () => {
  const book = workbook([columns, ["adventureworks-demo", "dept-001", "Engineering", "division-01", 1]]);
  const before = XLSX.utils.sheet_to_json(book.Sheets.Sheet1, {header: 1})[1];
  const result = prepareImport(book, columns);
  assert.equal(result.headersChanged, true);
  const uploaded = XLSX.read(XLSX.write(book, {type: "buffer", bookType: "xlsx"}));
  const rows = XLSX.utils.sheet_to_json<unknown[]>(uploaded.Sheets.Sheet1, {header: 1});
  assert.deepEqual(rows[0], ["owner", "name", "display_name", "parent_id", "is_enabled"]);
  assert.deepEqual(rows[1], before);
  assert.equal(result.rows[0].parentid, "division-01");
});

test("header matching ignores case/underscores and rejects ambiguous duplicates", () => {
  const result = prepareImport(workbook([["Owner", "DisplayName"], ["test", "Name"]]), columns);
  assert.equal(result.rows[0].displayname, "Name");
  assert.throws(() => prepareImport(workbook([["owner", "组织#OWNER"], ["a", "b"]]), columns), /duplicate/);
});

test("empty and unrelated worksheets cannot be confirmed", () => {
  assert.throws(() => prepareImport(workbook([["owner", "name"]]), columns), /No data/);
  assert.throws(() => prepareImport(workbook([["unrelated"], ["content"]]), columns), /No recognized/);
});

test("real Demo workbooks retain 22 groups and 290 users without data rewriting", {skip: !process.env.DEMO_DIRECTORY}, () => {
  for (const [file, count] of [["groups.xlsx", 22], ["users.xlsx", 290]] as const) {
    const book = XLSX.read(readFileSync(`${process.env.DEMO_DIRECTORY}/${file}`));
    const original = JSON.stringify(XLSX.utils.sheet_to_json(book.Sheets[book.SheetNames[0]]));
    const result = prepareImport(book, columns);
    assert.equal(result.rows.length, count);
    assert.equal(result.headersChanged, false);
    assert.ok(result.rows.every((row) => row.owner === "adventureworks-demo" && row.name));
    assert.equal(JSON.stringify(XLSX.utils.sheet_to_json(book.Sheets[book.SheetNames[0]])), original);
    if (file === "groups.xlsx") {
      assert.equal(result.rows.filter((row) => String(row.name).startsWith("dept-")).length, 16);
    } else {
      assert.equal(result.rows[0].name, "aw-0001");
      assert.equal(result.rows[0].displayname, "Ken J Sánchez");
      assert.ok(JSON.parse(String(result.rows[0].groups))[0].startsWith("adventureworks-demo/dept-"));
    }
  }
});
