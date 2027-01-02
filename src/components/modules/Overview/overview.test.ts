import { describe, expect, it } from "vitest";
import { campaignsCopy } from "@/copy/campaigns";
import { overviewCopy } from "@/copy/overview";
import type { Message } from "@/types/overview.types";
import { resultOf } from "./messageText";
import { todosOf } from "./todos";

const t = overviewCopy.en;
const day = (spent: string) => ({ day: "2027-01-15", sms: 0, calls: 0, spent });
const papers = (status: "OPEN" | "WAITING" | "SENT_BACK", reason: string | null = null) => ({ status, reason, files: [], submittedAt: null, details: null });
const free = { now: "0.40", next: null };
const prices = { SMS: free, BRAND_SMS: free, CALL_MINUTE: free };
const facts = (change: Partial<Parameters<typeof todosOf>[2]> = {}) => ({
  overview: { answers: [], days: [day("0.00")] },
  wallet: { balance: "500.00", prices },
  level: "FULL" as const,
  papers: null,
  isOwner: true,
  ...change,
});
const titles = (change: Parameters<typeof facts>[0]) => todosOf("en", t.todo, facts(change)).map(({ title }) => title);

describe("what needs doing", () => {
  it("is nothing when everything is fine", () => expect(titles({})).toEqual([]));

  it("starts with the people who wait", () => {
    const answers = [
      { campaignId: "a", name: "Orders $& more", cancelled: 31, callMe: 2 },
      { campaignId: "b", name: "Eid", cancelled: 1, callMe: 0 },
    ];
    const todos = todosOf("en", t.todo, facts({ overview: { answers, days: [day("0.00")] } }));
    expect(todos.map(({ title }) => title)).toEqual(["People waiting for your call: 2", "People who cancelled: 31", "People who cancelled: 1"]);
    expect(todos[1]?.text).toContain("Orders $& more:");
    expect(todos[1]?.href).toBe("/dashboard/campaigns/a?tab=cancelled");
  });

  it("says when the money does not last for a busy day", () => {
    const low = { balance: "90.00", prices };
    expect(titles({ wallet: low })).toEqual([]);
    expect(todosOf("en", t.todo, facts({ wallet: low, overview: { answers: [], days: [day("100.00"), day("0.00")] } }))[0]?.text).toBe(
      "Enough for about 225 SMS.",
    );
    expect(titles({ wallet: { ...low, balance: "0.00" } })).toEqual(["Your balance is empty"]);
  });

  it("is what they can prepare while the NID is not checked, and never paying", () => {
    expect(titles({ wallet: { balance: "0.00", prices }, level: "STARTER" })).toEqual(["Try the API for free", "Add your numbers"]);
  });

  it("asks for the business papers until they are handed in", () => {
    expect(titles({ level: "VERIFIED", papers: papers("OPEN") })).toEqual(["Send your business papers"]);
    expect(titles({ level: "VERIFIED", papers: papers("WAITING") })).toEqual([]);
    expect(todosOf("en", t.todo, facts({ level: "VERIFIED", papers: papers("SENT_BACK", "The license has expired.") }))[0]?.text).toBe(
      "The license has expired.",
    );
  });
});

describe("what became of a message", () => {
  const about = { id: "1", phone: "+8801711000001", at: "2027-01-15T06:00:00Z", from: null };
  it.each<[Message, string]>([
    [{ ...about, kind: "SMS", status: "SENT", reply: "CONFIRMED" }, "Confirmed"],
    [{ ...about, kind: "CODE", status: "SENT", reply: null }, "Sent"],
    [{ ...about, kind: "SMS", status: "SENDING", reply: null }, "On its way"],
    [{ ...about, kind: "SMS", status: "REFUSED", reply: null }, "Not sent"],
    [{ ...about, kind: "CALL", status: "ANSWERED", pressed: "2" }, "Pressed 2"],
    [{ ...about, kind: "CALL", status: "ANSWERED", pressed: null }, "Answered"],
    [{ ...about, kind: "CALL", status: "MISSED", pressed: null }, "No answer"],
  ])("%o", (message, words) => expect(resultOf("en", t.latest, campaignsCopy.en.replies, message)).toBe(words));

  it("leads nobody but the owner to the API keys", () => {
    expect(titles({ level: "STARTER", isOwner: false })).toEqual([t.todo.addList]);
  });
});
