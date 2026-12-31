import { expect, it } from "vitest";
import { writeWav } from "./phoneSound";

it("writes the file our API and a phone line take", () => {
  const file = Buffer.from(writeWav(new Float32Array([0, 0.5, -1, 3])));
  expect(file.toString("latin1", 0, 4) + file.toString("latin1", 8, 16)).toBe("RIFFWAVEfmt ");
  // One channel, 8,000 samples a second, 16 bits
  expect([file.readUInt16LE(20), file.readUInt16LE(22), file.readUInt32LE(24), file.readUInt32LE(28), file.readUInt16LE(34)]).toEqual([1, 1, 8000, 16000, 16]);
  expect([file.readUInt32LE(4), file.readUInt32LE(40), file.length]).toEqual([44, 8, 52]);
  // Too loud stays at the loudest there is
  expect([44, 46, 48, 50].map((at) => file.readInt16LE(at))).toEqual([0, 16384, -32767, 32767]);
});
