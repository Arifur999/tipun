import { describe, expect, it } from "vitest";
import { logText } from "./logText";

describe("logText", () => {
  it("puts the short names of the API into words", () => {
    expect(logText("en", { action: "kyc.opened", note: "TRADE_LICENSE" })).toBe("Paper opened: Trade license");
    expect(logText("en", { action: "rules.changed", note: "off: LINK, MANY" })).toBe(
      "Rules for holding campaigns changed: turned off: An unknown or shortened link, Suddenly many more people",
    );
    expect(logText("en", { action: "price.changed", note: "SMS 0.40 (0.2875), CALL_MINUTE 0.60 (0.46)" })).toBe(
      "New prices: One SMS 0.40 (bought at 0.2875), Calls, per minute 0.60 (bought at 0.46)",
    );
  });

  it("says what an own price was and is", () => {
    expect(logText("en", { action: "price.agreed", note: "SMS - > 0.35" })).toBe("Own price agreed: One SMS, from the usual price to ৳0.35");
    expect(logText("en", { action: "price.agreed", note: "SMS 0.35 > -, CALL_MINUTE - > 0.55" })).toBe(
      "Own price agreed: One SMS, from ৳0.35 to the usual price, Calls, per minute, from the usual price to ৳0.55",
    );
    expect(logText("en", { action: "price.agreed", note: "MONTH_FEE - > 1000.00" })).toBe("Own price agreed: Monthly fee, from no fee to ৳1,000.00");
    expect(logText("en", { action: "sender.changed", note: "- > NUSRAT" })).toBe("Name on the SMS changed: from no name to NUSRAT");
    expect(logText("en", { action: "rules.changed", note: "off: -" })).toBe("Rules for holding campaigns changed: all rules on");
  });

  it("writes prices in the digits of the page", () => {
    expect(logText("bn", { action: "price.agreed", note: "SMS - > 0.35" })).toContain("৳০.৩৫");
  });

  it("leaves what a person typed alone", () => {
    expect(logText("en", { action: "kyc.sent_back", note: "PAPERS: The TIN is missing" })).toBe("Papers sent back: Business papers: The TIN is missing");
    expect(logText("en", { action: "voice.refused", note: "order: Says BANK" })).toBe("Recording not accepted: order: Says BANK");
    expect(logText("en", { action: "customer.suspended", note: "SMS with a PIN" })).toBe("Account suspended: SMS with a PIN");
  });

  it("has words for something it does not know yet", () => {
    expect(logText("en", { action: "constructor", note: null })).toBe("Something else");
  });
});
