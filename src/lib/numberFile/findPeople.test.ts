import { describe, expect, it } from "vitest";
import { readCsv, decodeText } from "./csv";
import { cleanName, findPeople, readPhone } from "./findPeople";

const read = (text: string) => findPeople(readCsv(text));

describe("readPhone", () => {
  it.each([
    "01712345678",
    "1712345678",
    "1712345678.0",
    "+8801712345678",
    "8801712345678",
    "008801712345678",
    "০১৭১২-৩৪৫৬৭৮",
    "(017) 12.34 5678",
    "\u202a+880 1712\u2011345678\u202c",
  ])("reads %s", (cell) => expect(readPhone(cell)).toBe("01712345678"));

  it.each(["", "8.80171E+12", "0171234567", "017123456789", "01212345678", "+14155550123", "01712345678, 01812345678", "Rahim"])("refuses %s", (cell) =>
    expect(readPhone(cell)).toBeNull(),
  );
});

describe("findPeople", () => {
  it("skips the column names, repeated numbers and wrong ones", () => {
    expect(read("নাম,মোবাইল\nরহিমা বেগম,01711000001\nKarim,1711000002\n\nRahima,+8801711000001\nLandline,029123456\n")).toEqual({
      people: [
        { name: "রহিমা বেগম", phone: "01711000001" },
        { name: "Karim", phone: "01711000002" },
      ],
      rows: 4,
      repeated: 1,
      wrongLines: [6],
    });
  });

  it("finds the right columns in any order", () => {
    const text = "SL,Mobile,Address,Customer name\n1,01711000001,Sonaimuri,Rahima\n2,01711000002,Dhaka,Karim";
    expect(read(text).people.map((person) => person.name)).toEqual(["Rahima", "Karim"]);
    expect(read("1;01711000001;Rahima\n2;01711000002;Karim").people[1]).toEqual({ name: "Karim", phone: "01711000002" });
  });

  it("takes a plain list of numbers, one on each line", () => {
    expect(read("01711000001\r\n01711000002\r\n")).toMatchObject({ people: [{ name: "" }, { name: "" }], rows: 2, wrongLines: [] });
  });

  it("uses the name of a repeated number when the first one had none", () => {
    expect(read("name,phone\n,01711000001\nRahima,01711000001").people).toEqual([{ name: "Rahima", phone: "01711000001" }]);
  });

  it("takes the column called mobile, not the one with NID numbers", () => {
    const text = "Name,NID,Mobile\nRahima,1532481907,01711000001\nKarim,1998877665,1711000002\nSalma,1765000123,\n";
    expect(read(text)).toMatchObject({ people: [{ phone: "01711000001" }, { phone: "01711000002" }], wrongLines: [4] });
  });

  it("trusts numbers written with 0 or 880 when no column has a name", () => {
    const text = "1532481907,1767225600,01711000001\n1998877665,1767225601,+8801711000002\n1765000123,1767225602,\n";
    expect(read(text).people.map((person) => person.phone)).toEqual(["01711000001", "01711000002"]);
    expect(read("1532481907,০১৭১১০০০০০১").people[0]?.phone).toBe("01711000001");
  });

  it.each([
    ["ক্রমিক নাম্বার,নাম,মোবাইল", "১,রহিমা,01711000001"],
    ["SL,Father name,Customer name,Mobile", "1,Karim,রহিমা,01711000001"],
    ["Product name,Name,Phone", "Shirt,রহিমা,01711000001"],
    ["SL,Mobile,Buyer", "1,01711000001,রহিমা"],
  ])("finds the person's own name under %s", (titles, row) => {
    expect(read(`${titles}\n${row}`).people).toEqual([{ name: "রহিমা", phone: "01711000001" }]);
  });

  it("says why a file is no use", () => {
    expect(() => read("name,phone\nRahima,no number")).toThrow("NO_NUMBERS");
    expect(() => read("")).toThrow("NO_NUMBERS");
    const tooMany = Array.from({ length: 10_001 }, (_, n) => `018${String(n).padStart(8, "0")}`).join("\n");
    expect(() => read(tooMany)).toThrow("TOO_MANY");
    expect(() => read(`${tooMany}\n`.repeat(20))).toThrow("TOO_MANY");
  });
});

describe("readCsv", () => {
  it("keeps separators, quotes and line breaks inside a quoted cell", () => {
    expect(readCsv('"Begum, Rahima","say ""hi""\nthere"\n="01711000001",x').map((row) => row.cells)).toEqual([
      ["Begum, Rahima", 'say "hi"\nthere'],
      ["01711000001", "x"],
    ]);
  });

  it("reads the encodings Excel saves in", () => {
    const utf16 = new Uint8Array([0xff, 0xfe, ...[..."নাম"].flatMap((letter) => [letter.charCodeAt(0) & 255, letter.charCodeAt(0) >> 8])]);
    expect(decodeText(utf16)).toBe("নাম");
    expect(decodeText(new TextEncoder().encode("\ufeffনাম"))).toBe("নাম");
    expect(decodeText(new Uint8Array([0x4a, 0x6f, 0x73, 0xe9]))).toBe("José");
  });
});

describe("cleanName", () => {
  it("leaves out what may not stand in an SMS and never cuts a letter in half", () => {
    expect(cleanName("  <b>Rahima</b>\n Begum ")).toBe("b Rahima /b Begum");
    expect(cleanName(`${"a".repeat(59)}😀`)).toBe("a".repeat(59));
  });
});
