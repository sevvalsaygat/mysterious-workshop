import { OPENING_HOURS, SITE } from "@app/constants";

// schema.org day names, indexed like Date.getDay() (0 = Sunday)
const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/*
 * Structured data for search engines (schema.org LocalBusiness): name, address and
 * opening hours in a form Google can read. The description says the brand is
 * fictional, like the footer. No phone or e-mail: the site has none.
 */
export const LOCAL_BUSINESS = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  description: `${SITE.description} Hayali bir marka için hazırlanmış portfolyo projesidir.`,
  url: SITE.url,
  image: `${SITE.url}/opengraph-image.jpg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE.address.district,
    addressRegion: SITE.address.city,
    addressCountry: "TR",
  },
  // only the open days; days that are missing count as closed
  openingHoursSpecification: OPENING_HOURS.flatMap(({ day, hours }) =>
    hours
      ? [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: `https://schema.org/${DAYS[day]}`,
            opens: hours.open,
            closes: hours.close,
          },
        ]
      : [],
  ),
};
