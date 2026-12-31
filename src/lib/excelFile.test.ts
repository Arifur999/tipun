// @vitest-environment jsdom
import { expect, it } from "vitest";
import { writeExcel } from "./excelFile";
import { readXlsx } from "./numberFile/xlsx";

it("writes a file that reads back the same, with odd names kept as text", () => {
  const rows = [
    ["Name", "Mobile"],
    ["রহিমা & <Karim>", "01711000001"],
    ['=HYPERLINK("x")', "01711000002"],
  ];
  expect(readXlsx(writeExcel(rows)).map((row) => row.cells)).toEqual(rows);
  expect(readXlsx(writeExcel([["a\u0000b"]]))[0]?.cells).toEqual(["ab"]);
});
