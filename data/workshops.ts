import type { Workshop } from "@app/types";

import wheelImage from "@/public/images/cark-kase.webp";
import kidsImage from "@/public/images/cocuk-kaseler.webp";
import handBuildingImage from "@/public/images/elle-tabak.webp";
import glazingImage from "@/public/images/sirli-kupalar.webp";

export const WORKSHOPS: Workshop[] = [
  {
    slug: "carkta-ilk-adim",
    name: "Çarkta İlk Adım",
    level: "Başlangıç",
    duration: "4 hafta",
    rhythm: "haftada bir akşam",
    length: "4 hafta, haftada bir",
    schedule: "Çarşamba 18.00 – 20.00",
    capacity: "8 kişi",
    price: 7500,
    summary:
      "Çarkla ilk kez çalışacaklar için. Kili merkezleme, kase ve kupa çekme tekniklerini öğreniyor; kurs sonunda kendi parçalarını teslim alıyorsun.",
    image: wheelImage,
    imageAlt: "Çarkta yeni çekilmiş bir form",
  },
  {
    slug: "elle-sekillendirme",
    name: "Elle Şekillendirme",
    level: "Başlangıç",
    duration: "3 hafta",
    rhythm: "cumartesi sabahları",
    length: "3 hafta, haftada bir",
    schedule: "Cumartesi 10.00 – 12.30",
    capacity: "8 kişi",
    price: 5400,
    summary:
      "Çark kullanmadan, sucuk ve plaka teknikleriyle elde şekillendirme. Tabak, küçük kaplar ve kendi tasarladığın bir parça üzerinde çalışıyoruz.",
    image: handBuildingImage,
    imageAlt: "Keten örtü üstünde el yapımı tabak ve kaseler",
  },
  {
    slug: "sirlama-atolyesi",
    name: "Sırlama Atölyesi",
    level: "Orta seviye",
    duration: "tek gün",
    rhythm: "4 saat",
    length: "Tek gün, 4 saat",
    schedule: "Ayın ilk cumartesisi 14.00 – 18.00",
    capacity: "6 kişi",
    price: 2400,
    summary:
      "Bisküvi pişirimi yapılmış parçalar üzerinde sır uygulama, renk katmanlama ve daldırma teknikleri. Kendi bisküvi parçalarını da getirebilirsin.",
    image: glazingImage,
    imageAlt: "Rafta sırlı kupalar",
  },
  {
    slug: "cocuk-atolyesi",
    name: "Çocuk Atölyesi",
    level: "7–12 yaş",
    duration: "tek gün",
    rhythm: "2 saat",
    length: "Tek gün, 2 saat",
    schedule: "Cuma 16.00 – 18.00",
    capacity: "8 çocuk",
    price: 1200,
    summary:
      "Temel elle şekillendirme teknikleriyle çocuklar kendi kaselerini ve küçük figürlerini yapıyor. Parçalar fırınlandıktan sonra teslim ediliyor.",
    image: kidsImage,
    imageAlt: "Çocuk atölyesinde yapılmış küçük kaseler",
  },
];
