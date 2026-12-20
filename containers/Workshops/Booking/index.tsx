import { cacheLife } from "next/cache";

import { formatPrice } from "@app/lib/format";
import { getUpcomingGroups } from "@app/lib/groups";
import type { Workshop } from "@app/types";

import BookingForm from "../BookingForm";

type BookingPropTypes = { workshop: Workshop };

// Cached for a day: the page stays static, the dates are recalculated daily.
const getGroups = async (workshop: Workshop) => {
  "use cache";
  cacheLife("days");

  return getUpcomingGroups(workshop, new Date());
};

const Booking = async ({ workshop }: BookingPropTypes) => {
  // Only plain values go to the client; the photo is not needed there.
  const groups = await getGroups(workshop);

  return (
    <aside
      id="booking"
      aria-labelledby="booking-title"
      className="scroll-mt-6 rounded-2xl bg-espresso p-[clamp(24px,2.6vw,40px)] text-cream desktop:sticky desktop:top-6"
    >
      <BookingForm
        slug={workshop.slug}
        price={formatPrice(workshop.price)}
        groups={groups}
      />
    </aside>
  );
};

export default Booking;
