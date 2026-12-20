import type { StaticImageData } from "next/image";

export type OpeningHours = {
  day: number; // 0 = Sunday … 6 = Saturday, same as Date.getDay()
  name: string;
  hours: { open: string; close: string } | null; // "10:00"; null = closed
};

export type Workshop = {
  slug: string; // used in the URL: /workshops/carkta-ilk-adim
  name: string;
  level: string; // "Başlangıç", or an age range for kids
  duration: string; // "4 hafta", "tek gün"
  rhythm: string; // "haftada bir akşam", "4 saat"
  length: string; // full sentence for the facts list: "4 hafta, haftada bir"
  schedule: string; // "Çarşamba 18.00 – 20.00"
  capacity: string; // "8 kişi", "8 çocuk"
  seats: number;
  weekday: number; // groups start on the first such day of the month (0 = Sunday)
  sessions: number; // 4 = four weeks in a row, 1 = a single day
  price: number; // per person, in Turkish lira
  summary: string;
  image: StaticImageData;
  wideImage?: StaticImageData; // 21/9 photo of the detail page; falls back to image
  imageAlt: string;
  program: {
    title: string;
    steps: { when: string; title: string; text: string }[];
  };
  included: string[];
  preparation: string[];
};

export type WorkshopGroup = {
  id: string; // start date: "2027-01-06"
  title: string; // "6 Ocak'ta başlıyor"
  detail: string; // "4 çarşamba · 3 yer kaldı"
  isFull: boolean;
};

export type Product = {
  slug: string;
  name: string;
  type: "Kase" | "Kupa" | "Fincan" | "Tabak" | "Vazo"; // shown on the card
  category: "bowl" | "cup" | "plate" | "vase"; // used by the filter
  size: string; // "Ø 14 cm", "300 ml"
  image: StaticImageData;
};
