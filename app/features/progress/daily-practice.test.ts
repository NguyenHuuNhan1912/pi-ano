import { describe, expect, it } from "vitest";
import type { PracticeSession } from "~/services/storage-schema";
import { summarizePractice } from "./daily-practice";

const now = new Date(2026, 2, 10, 15);
const session = (daysAgo: number, durationSeconds = 60) =>
  ({ endedAt: new Date(2026, 2, 10 - daysAgo, 12).toISOString(), durationSeconds }) as PracticeSession;

describe("summarizePractice", () => {
  it("adds up today and fills the week", () => {
    const { week, todaySeconds } = summarizePractice([session(0), session(0, 30), session(2)], now);
    expect(todaySeconds).toBe(90);
    expect(week.map((day) => day.seconds)).toEqual([0, 0, 0, 0, 60, 0, 90]);
  });

  it("keeps the streak alive until today is over", () => {
    expect(summarizePractice([session(1), session(2)], now).streak).toBe(2);
    expect(summarizePractice([session(0), session(1), session(3)], now).streak).toBe(2);
    expect(summarizePractice([session(2)], now).streak).toBe(0);
  });
});
