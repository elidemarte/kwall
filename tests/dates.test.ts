import { describe, expect, it } from "vitest";
import { events } from "@/data/events";
import { dayOf, formatDay, formatMonth, monthShort, yearOf } from "@/lib/dates";
import { pastEvents, upcomingEvents } from "@/lib/events";

describe("date formatting", () => {
  it("formats a month", () => {
    expect(formatMonth("2026-09")).toBe("September 2026");
    expect(formatMonth("2015-12")).toBe("December 2015");
  });

  it("formats a single day", () => {
    expect(formatDay("2027-01-03")).toBe("January 3, 2027");
    expect(formatDay("2027-01-03", "2027-01-03")).toBe("January 3, 2027");
  });

  it("formats a range within one month", () => {
    expect(formatDay("2026-11-12", "2026-11-15")).toBe("November 12–15, 2026");
  });

  it("formats a range across months", () => {
    expect(formatDay("2026-11-29", "2026-12-02")).toBe("November 29 – December 2, 2026");
  });

  it("splits a date into its parts", () => {
    expect(monthShort("2026-11-12")).toBe("Nov");
    expect(dayOf("2026-11-04")).toBe(4);
    expect(yearOf("2027-05-06")).toBe(2027);
  });
});

describe("upcoming / past split", () => {
  const today = "2026-11-10";

  it("puts every event in exactly one list", () => {
    expect(upcomingEvents(today).length + pastEvents(today).length).toBe(events.length);
  });

  it("lists upcoming soonest first and past most recent first", () => {
    const up = upcomingEvents(today).map((e) => e.date);
    const past = pastEvents(today).map((e) => e.date);
    expect(up).toEqual([...up].sort());
    expect(past).toEqual([...past].sort().reverse());
  });

  it("counts an event as upcoming on the day it happens", () => {
    expect(upcomingEvents("2026-11-22").some((e) => e.date === "2026-11-22")).toBe(true);
    expect(pastEvents("2026-11-23").some((e) => e.date === "2026-11-22")).toBe(true);
  });

  it("keeps a multi-day event upcoming until its last day has passed", () => {
    const isConference = (e: { date: string }) => e.date === "2026-11-12";
    expect(upcomingEvents("2026-11-14").some(isConference)).toBe(true);
    expect(upcomingEvents("2026-11-15").some(isConference)).toBe(true);
    expect(pastEvents("2026-11-16").some(isConference)).toBe(true);
  });
});
