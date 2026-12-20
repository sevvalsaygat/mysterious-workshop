import type { Product } from "@app/types";

import dalVazo from "@/public/images/urun-dal-vazo.webp";
import derinKase from "@/public/images/urun-derin-kase.webp";
import kahveFincani from "@/public/images/urun-kahve-fincani.webp";
import kumVazo from "@/public/images/urun-kum-vazo.webp";
import sabahKupasi from "@/public/images/urun-sabah-kupasi.webp";
import servisTabagi from "@/public/images/urun-servis-tabagi.webp";
import toprakKase from "@/public/images/urun-toprak-kase.webp";
import zeytinTabagi from "@/public/images/urun-zeytin-tabagi.webp";

export const PRODUCTS: Product[] = [
  {
    slug: "toprak-kase",
    name: "Toprak Kase",
    type: "Kase",
    category: "bowl",
    size: "Ø 14 cm",
    image: toprakKase,
  },
  {
    slug: "sabah-kupasi",
    name: "Sabah Kupası",
    type: "Kupa",
    category: "cup",
    size: "300 ml",
    image: sabahKupasi,
  },
  {
    slug: "zeytin-tabagi",
    name: "Zeytin Tabağı",
    type: "Tabak",
    category: "plate",
    size: "Ø 22 cm",
    image: zeytinTabagi,
  },
  {
    slug: "kum-vazo",
    name: "Kum Vazo",
    type: "Vazo",
    category: "vase",
    size: "24 cm",
    image: kumVazo,
  },
  {
    slug: "derin-kase",
    name: "Derin Kase",
    type: "Kase",
    category: "bowl",
    size: "Ø 18 cm",
    image: derinKase,
  },
  {
    slug: "kahve-fincani",
    name: "Kahve Fincanı",
    type: "Fincan",
    category: "cup",
    size: "90 ml",
    image: kahveFincani,
  },
  {
    slug: "servis-tabagi",
    name: "Servis Tabağı",
    type: "Tabak",
    category: "plate",
    size: "Ø 30 cm",
    image: servisTabagi,
  },
  {
    slug: "dal-vazo",
    name: "Dal Vazo",
    type: "Vazo",
    category: "vase",
    size: "32 cm",
    image: dalVazo,
  },
];

// The first row is the selection shown on the home page.
export const FEATURED_PRODUCTS = PRODUCTS.slice(0, 4);

export const PRODUCT_CATEGORIES: {
  value: Product["category"];
  label: string;
}[] = [
  { value: "bowl", label: "Kaseler" },
  { value: "cup", label: "Kupa ve fincanlar" },
  { value: "plate", label: "Tabaklar" },
  { value: "vase", label: "Vazolar" },
];
