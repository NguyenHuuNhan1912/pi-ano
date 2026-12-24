import type { PracticeSession } from "~/services/storage-schema";

export interface PracticeDay {
  key: string;
  date: Date;
  seconds: number;
  isToday: boolean;
}

function dayKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function daysBefore(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - days);
}

/** The last seven days (oldest first) and the current run of practice days. */
export function summarizePractice(sessions: PracticeSession[], now = new Date()) {
  const byDay = new Map<string, number>();
  for (const session of sessions) {
    const key = dayKey(new Date(session.endedAt));
    byDay.set(key, (byDay.get(key) ?? 0) + session.durationSeconds);
  }

  const week: PracticeDay[] = Array.from({ length: 7 }, (_, index) => {
    const date = daysBefore(now, 6 - index);
    const key = dayKey(date);
    return { key, date, seconds: byDay.get(key) ?? 0, isToday: index === 6 };
  });

  // A streak survives until the end of today, even before today's session.
  let offset = byDay.has(dayKey(now)) ? 0 : 1;
  let streak = 0;
  while (byDay.has(dayKey(daysBefore(now, offset)))) {
    streak++;
    offset++;
  }
  return { week, streak, todaySeconds: week[6].seconds };
}

/** Everyone gets the same pick all day long, and a new one tomorrow. */
export function pickOfTheDay<T>(items: T[], now = new Date()): T | undefined {
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000);
  return items[day % items.length];
}
