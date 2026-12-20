"use client";

import { getOpeningStatus } from "@app/lib/openingStatus";
import { useCurrentMinute } from "@app/lib/useCurrentMinute";

const OpenStatus: React.FC = () => {
  const now = useCurrentMinute();

  // Keeps the line's height until the time is known, so nothing below it moves.
  if (!now) return <span aria-hidden="true" className="block h-[1.7em]" />;

  const status = getOpeningStatus(now);

  return (
    <span className="flex items-center gap-2">
      {status.isOpen && (
        <span aria-hidden="true" className="size-1.75 rounded-full bg-olive" />
      )}
      {status.label}
    </span>
  );
};

export default OpenStatus;
