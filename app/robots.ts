import type { MetadataRoute } from "next";

import { SITE } from "@app/constants";

// /robots.txt: every page may be crawled; points crawlers to the sitemap.
const robots = (): MetadataRoute.Robots => {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
};

export default robots;
