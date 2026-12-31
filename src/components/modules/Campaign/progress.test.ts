import { describe, expect, it } from "vitest";
import { campaignsCopy } from "@/copy/campaigns";
import type { CampaignDetail } from "@/types/campaign.types";
import { callText } from "./callText";
import { isOnlyCalling, secondsUntilNews } from "./progress";

const NOW = new Date("2027-01-15T06:00:00Z").getTime();
const campaign = (change: Partial<CampaignDetail>) =>
  ({
    state: "LIVE",
    call: { voiceId: null, name: "order", after: 2 },
    counts: { QUEUED: 0, SENDING: 0, SENT: 3 },
    nextCallAt: "2027-01-15T08:00:00Z",
    ...change,
  }) as CampaignDetail;

describe("a campaign with calls", () => {
  it("knows when only the calls are left", () => {
    expect(isOnlyCalling(campaign({}))).toBe(true);
    expect(isOnlyCalling(campaign({ call: null }))).toBe(false);
    expect(isOnlyCalling(campaign({ state: "PAUSED" }))).toBe(false);
    expect(isOnlyCalling(campaign({ counts: { QUEUED: 0, SENDING: 1 } as CampaignDetail["counts"] }))).toBe(false);
  });

  it("looks less often while nobody is called yet", () => {
    expect(secondsUntilNews(campaign({}), NOW)).toBe(60);
    expect(secondsUntilNews(campaign({ nextCallAt: "2027-01-15T05:59:00Z" }), NOW)).toBe(5);
    expect(secondsUntilNews(campaign({ nextCallAt: null }), NOW)).toBe(5);
  });

  it("says what became of a call", () => {
    const t = campaignsCopy.en;
    expect(callText("en", t, { status: "ANSWERED", pressed: "1" })).toBe("Answered, pressed 1");
    expect(callText("bn", campaignsCopy.bn, { status: "ANSWERED", pressed: "3" })).toContain("৩ চেপেছেন");
    expect(callText("en", t, { status: "MISSED", pressed: null })).toBe("Did not answer");
    expect(callText("en", t, null)).toBe("None");
  });
});
