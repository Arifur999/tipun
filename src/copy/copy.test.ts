import { describe, expect, it } from "vitest";
import { adminCopy } from "./admin";
import { apiKeysCopy } from "./apiKeys";
import { areasCopy } from "./areas";
import { authCopy } from "./auth";
import { campaignsCopy } from "./campaigns";
import { contactsCopy } from "./contacts";
import { districtsCopy } from "./districts";
import { docsCopy } from "./docs";
import { errorsCopy } from "./errors";
import { homeCopy } from "./home";
import { kycCopy } from "./kyc";
import { overviewCopy } from "./overview";
import { panelCopy } from "./panel";
import { pricingCopy } from "./pricing";
import { replyCopy } from "./reply";
import { securityCopy } from "./security";
import { siteCopy } from "./site";
import { voicesCopy } from "./voices";
import { walletCopy } from "./wallet";

/** Where every text sits, with list items numbered, so a sentence missing in one language shows up. */
const paths = (value: unknown, at = ""): string[] =>
  typeof value === "object" && value !== null ? Object.entries(value).flatMap(([key, child]) => paths(child, `${at}.${key}`)) : [at];

describe("copy", () => {
  it.each(
    Object.entries({
      siteCopy,
      homeCopy,
      pricingCopy,
      docsCopy,
      authCopy,
      errorsCopy,
      panelCopy,
      overviewCopy,
      walletCopy,
      contactsCopy,
      campaignsCopy,
      voicesCopy,
      areasCopy,
      districtsCopy,
      replyCopy,
      apiKeysCopy,
      kycCopy,
      securityCopy,
      adminCopy,
    }),
  )("%s says the same things in both languages", (_name, copy) => {
    expect(paths(copy.en).filter((path) => !path.endsWith(".good"))).toEqual(paths(copy.bn).filter((path) => !path.endsWith(".good")));
  });

  it("works out the sample campaign from the real rates", () => {
    const end = homeCopy.en.followUp.steps.at(-1);
    expect(end?.title).toBe("378 confirmed, cost ৳328.40");
    expect(end?.note).toContain("৳500 ");
  });
});
