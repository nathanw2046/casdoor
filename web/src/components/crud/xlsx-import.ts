import * as XLSX from "xlsx";

/** Match the server's case/underscore-insensitive struct field lookup. */
export function importField(header: string): string {
  return header.slice(header.lastIndexOf("#") + 1).trim().replace(/^\uFEFF/, "");
}

export function importKey(header: string): string {
  return importField(header).toLowerCase().replace(/_/g, "");
}

export interface PreparedImport {
  rows: Record<string, unknown>[];
  headersChanged: boolean;
}

/** Keep preview and submitted workbook on the same field mapping. */
export function prepareImport(workbook: XLSX.WorkBook, columns: string[]): PreparedImport {
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  if (!sheet || !sheet["!ref"]) {
    throw new Error("No data rows found in the first worksheet");
  }
  const range = XLSX.utils.decode_range(sheet["!ref"]);
  const seen = new Set<string>();
  const recognized = new Set(columns.map(importKey));
  let matchingFields = 0;
  let headersChanged = false;
  for (let col = range.s.c; col <= range.e.c; col++) {
    const cell = sheet[XLSX.utils.encode_cell({r: range.s.r, c: col})];
    if (!cell || cell.v === undefined || cell.v === "") {
      continue;
    }
    const header = String(cell.v);
    const key = importKey(header);
    if (!key || seen.has(key)) {
      throw new Error("Empty or duplicate import field: " + importField(header));
    }
    seen.add(key);
    if (recognized.has(key)) {
      matchingFields++;
    }
    const field = importField(header);
    if (field !== header) {
      cell.v = field;
      cell.t = "s";
      delete cell.w;
      delete cell.f;
      headersChanged = true;
    }
  }
  if (matchingFields === 0) {
    throw new Error("No recognized import fields in the first worksheet");
  }
  const source = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet);
  if (source.length === 0) {
    throw new Error("No data rows found in the first worksheet");
  }
  const rows = source.map((row) => Object.fromEntries(
    Object.entries(row).map(([header, value]) => [importKey(header), value]),
  ));
  return {rows, headersChanged};
}
