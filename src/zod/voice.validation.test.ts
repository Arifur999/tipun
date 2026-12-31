import { expect, it } from "vitest";
import { voiceSchema } from "./voice.validation";

const wav = (size = 100, type = "audio/wav") => new File([new Uint8Array(size)], "recording.wav", { type });
const isRight = (name: string, file = wav()) => voiceSchema.safeParse({ name, file }).success;

it("takes names that are easy to type over", () => {
  expect(voiceSchema.parse({ name: "  অর্ডার   কনফার্ম ", file: wav() }).name).toBe("অর্ডার কনফার্ম");
  expect(isRight("order-confirm_2")).toBe(true);
  for (const name of ["", "a", "-order", "order<1>", "a".repeat(41), "order\nconfirm"]) expect(isRight(name)).toBe(false);
});

it("takes only sound of a phone's size", () => {
  expect(isRight("order", wav(720_044))).toBe(true);
  expect(isRight("order", wav(0))).toBe(false);
  expect(isRight("order", wav(900_000))).toBe(false);
  expect(isRight("order", wav(100, "audio/mpeg"))).toBe(false);
});
