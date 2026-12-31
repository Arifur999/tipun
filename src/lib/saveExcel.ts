/** Hands the browser an .xlsx file to save. It is made here, so our server never sees it. */
export async function saveExcel(name: string, rows: string[][]) {
  const { writeExcel } = await import("@/lib/excelFile");
  const address = URL.createObjectURL(new Blob([new Uint8Array(writeExcel(rows))]));
  Object.assign(document.createElement("a"), { href: address, download: `${name}.xlsx` }).click();
  // Some browsers read the file only a moment after the click
  setTimeout(() => URL.revokeObjectURL(address), 60_000);
}
