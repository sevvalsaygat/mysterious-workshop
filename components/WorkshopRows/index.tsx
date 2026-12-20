import Link from "next/link";

import cn from "classnames";

import { formatPrice } from "@app/lib/format";
import type { Workshop } from "@app/types";

type WorkshopRowsPropTypes = {
  workshops: Workshop[];
  label: string; // names the list for screen readers
  tone?: "light" | "dark"; // background it sits on
};

const TONE_CLASSES = {
  light: {
    line: "border-earth/25",
    info: "text-muted",
    circle: "border-earth/35",
  },
  dark: {
    line: "border-cream/20",
    info: "text-muted-light",
    circle: "border-cream/45",
  },
};

// Photo-less workshop list: name, short info, price and an arrow. Each row is one link.
const WorkshopRows: React.FC<WorkshopRowsPropTypes> = ({
  workshops,
  label,
  tone = "light",
}) => {
  const tones = TONE_CLASSES[tone];

  return (
    <ul aria-label={label} className={cn("flex flex-col border-t", tones.line)}>
      {workshops.map((workshop) => (
        <li
          key={workshop.slug}
          className={cn("flex flex-1 border-b", tones.line)}
        >
          <Link
            href={`/workshops/${workshop.slug}`}
            className="group grid flex-1 grid-cols-[minmax(0,1fr)_auto_44px] items-center gap-x-6 gap-y-2 py-5.5 max-[560px]:grid-cols-[minmax(0,1fr)_44px]"
          >
            <span className="flex flex-col gap-1.5 transition-transform duration-400 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:translate-x-2 group-focus-visible:translate-x-2">
              <span className="font-serif text-[clamp(24px,2.3vw,34px)] leading-[1.1]">
                {workshop.name}
              </span>
              <span className={cn("text-sm", tones.info)}>
                {workshop.level} · {workshop.duration} · {workshop.rhythm}
              </span>
            </span>

            <span className="text-[15px] font-bold whitespace-nowrap max-[560px]:col-start-1 max-[560px]:row-start-2">
              {formatPrice(workshop.price)}
            </span>

            <span
              aria-hidden="true"
              className={cn(
                "grid size-11 place-items-center rounded-full border text-[15px] transition-colors duration-300 group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-white group-focus-visible:border-terracotta group-focus-visible:bg-terracotta group-focus-visible:text-white max-[560px]:col-start-2 max-[560px]:row-span-2 max-[560px]:row-start-1",
                tones.circle,
              )}
            >
              ↗
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default WorkshopRows;
