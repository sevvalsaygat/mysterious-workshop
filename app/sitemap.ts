import type { MetadataRoute } from "next";

import { SITE } from "@app/constants";
import { WORKSHOPS } from "@app/data";

// /sitemap.xml: every page search engines should find, built at build time.
// No lastModified: we have no real edit dates, and a made-up one is ignored anyway.
const sitemap = (): MetadataRoute.Sitemap => {
  const pages = ["", "/workshops", "/collection", "/about", "/contact"];
  const workshops = WORKSHOPS.map(({ slug }) => `/workshops/${slug}`);

  return [...pages, ...workshops].map((path) => ({
    url: `${SITE.url}${path}`,
  }));
};

export default sitemap;
