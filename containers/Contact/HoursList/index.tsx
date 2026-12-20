"use client";

import cn from "classnames";

import { OPENING_HOURS } from "@app/constants";
import { getIstanbulTime } from "@app/lib/openingStatus";
import { useCurrentMinute } from "@app/lib/useCurrentMinute";

const formatHours = ({ open, close }: { open: string; close: string }) =>
  `${open} – ${close}`.replaceAll(":", ".");

// The whole week is in the HTML; only the "Bugün" label waits for the visitor's clock.
const HoursList: React.FC = () => {
  const now = useCurrentMinute();
  const today = now && getIstanbulTime(now).day;

  return (
    <ul
      aria-label="Haftalık çalışma saatleri"
      className="divide-y divide-cream/20 border-y border-cream/20"
    >
      {OPENING_HOURS.map(({ day, name, hours }) => (
        <li
          key={day}
          className={cn("flex items-center justify-between gap-4 py-5", {
            "text-muted-light": !hours,
          })}
        >
          <span className="flex items-center gap-3.5">
            <span className="font-serif text-[clamp(22px,2vw,28px)] font-light">
              {name}
            </span>
            {day === today && (
              <span className="rounded-full bg-cream px-2.5 py-1 text-xs font-semibold tracking-[0.08em] text-earth uppercase">
                Bugün
              </span>
            )}
          </span>
          <span className={cn({ "font-semibold": day === today })}>
            {hours ? formatHours(hours) : "Kapalı"}
          </span>
        </li>
      ))}
    </ul>
  );
};

export default HoursList;
