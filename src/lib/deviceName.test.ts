import { describe, expect, it } from "vitest";
import { deviceName } from "./deviceName";

const WINDOWS = "Mozilla/5.0 (Windows NT 10.0; Win64; x64)";
const PHONE = "Mozilla/5.0 (Linux; Android 14; SM-A155F) AppleWebKit/537.36 (KHTML, like Gecko)";
const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko)";

describe("deviceName", () => {
  it.each([
    [`${WINDOWS} AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36`, "Chrome, Windows"],
    [`${WINDOWS} AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0`, "Edge, Windows"],
    [`${WINDOWS} Gecko/20100101 Firefox/146.0`, "Firefox, Windows"],
    [`${PHONE} Chrome/143.0.0.0 Mobile Safari/537.36`, "Chrome, Android"],
    [`${PHONE} SamsungBrowser/29.0 Chrome/136.0.0.0 Mobile Safari/537.36`, "Samsung Internet, Android"],
    [`${PHONE} Version/4.0 Chrome/143.0.0.0 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/495.0.0.45;]`, "Facebook, Android"],
    [`${IPHONE} Version/18.2 Mobile/15E148 Safari/604.1`, "Safari, iPhone"],
    [`${IPHONE} CriOS/143.0.0.0 Mobile/15E148 Safari/604.1`, "Chrome, iPhone"],
    ["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Safari/605.1.15", "Safari, Mac"],
  ])("reads %s", (userAgent, name) => {
    expect(deviceName(userAgent)).toBe(name);
  });

  it("does not guess", () => {
    expect(deviceName("curl/8.9.1")).toBeNull();
    expect(deviceName("")).toBeNull();
    expect(deviceName(null)).toBeNull();
  });
});
