import { TIME_ZONE } from "@app/constants";
import type { Workshop, WorkshopGroup } from "@app/types";

const WEEKDAYS = [
  "pazar",
  "pazartesi",
  "salı",
  "çarşamba",
  "perşembe",
  "cuma",
  "cumartesi",
];

// Month names with the Turkish "in/on" suffix: 6 Ocak'ta, 4 Haziran'da
const MONTHS = [
  ["Ocak", "ta"],
  ["Şubat", "ta"],
  ["Mart", "ta"],
  ["Nisan", "da"],
  ["Mayıs", "ta"],
  ["Haziran", "da"],
  ["Temmuz", "da"],
  ["Ağustos", "ta"],
  ["Eylül", "de"],
  ["Ekim", "de"],
  ["Kasım", "da"],
  ["Aralık", "ta"],
];

// Demo availability: the nearest group is full, the next one is filling up.
const getFreeSeats = (index: number, seats: number) => [0, 3][index] ?? seats;

// "2026-12-20": today's date in Istanbul
const getToday = (now: Date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(now);

// The next three groups. Every group starts on the first `weekday` of a month.
export const getUpcomingGroups = (
  { weekday, sessions, seats }: Workshop,
  now: Date,
): WorkshopGroup[] => {
  const today = getToday(now);
  const [year, month] = today.split("-").map(Number);
  const groups: WorkshopGroup[] = [];

  for (let offset = 0; groups.length < 3; offset++) {
    const start = new Date(Date.UTC(year, month - 1 + offset, 1));
    start.setUTCDate(1 + ((weekday - start.getUTCDay() + 7) % 7));

    // New Year's Day is a holiday: that group starts a week later.
    if (start.getUTCMonth() === 0 && start.getUTCDate() === 1) {
      start.setUTCDate(8);
    }

    const id = start.toISOString().slice(0, 10);
    if (id <= today) continue;

    const [monthName, suffix] = MONTHS[start.getUTCMonth()];
    const date = `${start.getUTCDate()} ${monthName}`;
    const free = getFreeSeats(groups.length, seats);

    groups.push({
      id,
      title:
        sessions > 1
          ? `${date}'${suffix} başlıyor`
          : `${date} ${WEEKDAYS[weekday]}`,
      detail: [
        sessions > 1 ? `${sessions} ${WEEKDAYS[weekday]}` : "tek gün",
        free === 0
          ? "dolu"
          : free < seats
            ? `${free} yer kaldı`
            : `${free} yer var`,
      ].join(" · "),
      isFull: free === 0,
    });
  }

  return groups;
};
