// @vitest-environment jsdom
import { strToU8, zipSync } from "fflate";
import { describe, expect, it } from "vitest";
import { findPeople } from "./findPeople";
import { readXlsx } from "./xlsx";

const RELS = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
const MAIN = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";

/** A workbook the way Excel writes it, with only the parts we read. */
function workbook(sheet: string, texts: string[] = [], sheetTarget = "worksheets/sheet2.xml") {
  return zipSync({
    "xl/workbook.xml": strToU8(
      `<workbook xmlns="${MAIN}" xmlns:r="${RELS}"><sheets><sheet name="Old" sheetId="1" state="hidden" r:id="rId1"/><sheet name="People" sheetId="2" r:id="rId2"/></sheets></workbook>`,
    ),
    "xl/_rels/workbook.xml.rels": strToU8(
      `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${RELS}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${RELS}/worksheet" Target="${sheetTarget}"/><Relationship Id="rId3" Type="${RELS}/sharedStrings" Target="sharedStrings.xml"/></Relationships>`,
    ),
    "xl/worksheets/sheet1.xml": strToU8(`<worksheet xmlns="${MAIN}"><sheetData/></worksheet>`),
    "xl/worksheets/sheet2.xml": strToU8(sheet),
    "xl/sharedStrings.xml": strToU8(`<sst xmlns="${MAIN}">${texts.map((text) => `<si>${text}</si>`).join("")}</sst>`),
  });
}

describe("readXlsx", () => {
  const sheet = `<worksheet xmlns="${MAIN}"><sheetData>
    <row r="1"><c r="A1" t="s"><v>0</v></c><c r="C1" t="s"><v>1</v></c></row>
    <row r="2"><c r="A2" t="s"><v>2</v></c><c r="C2"><v>1711000001</v></c></row>
    <row r="5"><c r="A5" t="inlineStr"><is><t>Karim</t></is></c><c r="C5"><v>8.801711000002E12</v></c></row>
    <row r="6"><c r="A6" t="str"><f>A5</f><v>Salma</v></c><c r="C6" t="s"><v>3</v></c></row>
  </sheetData></worksheet>`;
  const texts = ["<t>নাম</t>", "<t>মোবাইল</t>", "<r><t>রহিমা </t></r><r><t>বেগম</t></r><rPh><t>x</t></rPh>", "<t>+880 1711-000003 &amp; more</t>"];

  it("reads the first visible sheet, numbers and texts alike", () => {
    const rows = readXlsx(workbook(sheet, texts));
    expect(rows[1]).toEqual({ line: 2, cells: ["রহিমা বেগম", "", "1711000001"] });
    expect(findPeople(rows)).toEqual({
      people: [
        { name: "রহিমা বেগম", phone: "01711000001" },
        { name: "Karim", phone: "01711000002" },
      ],
      rows: 3,
      repeated: 0,
      wrongLines: [6],
    });
  });

  it("leaves out hidden rows and columns, and numbers that have lost their last digits", () => {
    const filtered = `<worksheet xmlns="${MAIN}"><cols><col min="1" max="1"/><col min="2" max="3" hidden="1"/></cols><sheetData>
      <row r="1"><c r="B1"><v>1811000001</v></c><c r="D1"><v>1711000001</v></c></row>
      <row r="2" hidden="1"><c r="D2"><v>1711000002</v></c></row>
      <row r="3" hidden="0"><c r="D3"><v>8801711000003</v></c></row>
      <row r="4"><c r="D4"><v>8801710000000</v></c></row>
    </sheetData></worksheet>`;
    expect(findPeople(readXlsx(workbook(filtered)))).toMatchObject({ people: [{ phone: "01711000001" }, { phone: "01711000003" }], wrongLines: [4] });
  });

  it("reads files from other programs, with prefixes and full addresses", () => {
    const prefixed = `<x:worksheet xmlns:x="${MAIN}"><x:sheetData><x:row><x:c t="inlineStr"><x:is><x:t>Rahima</x:t></x:is></x:c><x:c><x:v>1711000001</x:v></x:c></x:row></x:sheetData></x:worksheet>`;
    expect(readXlsx(workbook(prefixed, [], "/xl/worksheets/sheet2.xml"))).toEqual([{ line: 1, cells: ["Rahima", "1711000001"] }]);
  });

  it("refuses a file that unpacks into something huge, and a zip that is no workbook", () => {
    const huge = zipSync({ "xl/workbook.xml": new Uint8Array(21_000_000) }, { level: 1 });
    expect(huge.length).toBeLessThan(1_000_000);
    expect(() => readXlsx(huge)).toThrow("TOO_MANY");
    expect(() => readXlsx(zipSync({ "word/document.xml": strToU8("<w/>") }))).toThrow("UNREADABLE");
  });
});
