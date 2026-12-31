import { createHmac } from "node:crypto";
import { expect, it } from "vitest";
import { docsSamples } from "./codeSamples";

/** Developers paste this one into a server that decides about orders, so it has to work as it is. */
it("the sample that checks a signature works", async () => {
  const source = `${docsSamples("en").checkSignature}\nexport { isFromTipun };`;
  const { isFromTipun } = await import(/* @vite-ignore */ `data:text/javascript,${encodeURIComponent(source)}`);
  const body = '{"event":"sms.sent"}';
  const sign = (secret: string, seconds = Math.floor(Date.now() / 1000)) => ({
    seconds,
    mark: `v1=${createHmac("sha256", secret).update(`${seconds}.${body}`).digest("hex")}`,
  });
  const { seconds, mark } = sign("whsec_new");

  expect(isFromTipun(body, `t=${seconds},${mark}`, "whsec_new")).toBe(true);
  expect(isFromTipun(body, `t=${seconds},${mark},${sign("whsec_old", seconds).mark}`, "whsec_old")).toBe(true);
  expect(isFromTipun(`${body} `, `t=${seconds},${mark}`, "whsec_new")).toBe(false);
  expect(isFromTipun(body, `t=${seconds},${mark}`, "whsec_other")).toBe(false);
  const old = sign("whsec_new", seconds - 600);
  expect(isFromTipun(body, `t=${old.seconds},${old.mark}`, "whsec_new")).toBe(false);
  for (const header of ["", "t=", "t=now,v1=", `v1=${"é".repeat(64)}`]) expect(isFromTipun(body, header, "whsec_new")).toBe(false);
});
