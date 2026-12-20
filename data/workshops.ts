import type { Workshop } from "@app/types";

import wheelWideImage from "@/public/images/cark-genis.webp";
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
    seats: 8,
    weekday: 3,
    sessions: 4,
    price: 7500,
    summary:
      "Çarkla ilk kez çalışacaklar için. Kili merkezleme, kase ve kupa çekme tekniklerini öğreniyor; kurs sonunda kendi parçalarını teslim alıyorsun.",
    image: wheelImage,
    wideImage: wheelWideImage,
    imageAlt: "Çarkta yeni çekilmiş bir form",
    program: {
      title: "Dört haftada neler yapıyoruz?",
      steps: [
        {
          when: "İlk hafta",
          title: "Kil hazırlama ve merkezleme",
          text: "Kilin yoğrulması ve çarkta merkezlenmesi üzerine çalışıyoruz; ilk silindir formlarını çekiyorsun.",
        },
        {
          when: "İkinci hafta",
          title: "İlk kaseler",
          text: "Duvarı inceltmeyi ve formu açmayı çalışıyoruz; iki üç kase çekiyorsun.",
        },
        {
          when: "Üçüncü hafta",
          title: "Kupa ve kulp",
          text: "Kupa formunu çekiyor, kulp hazırlayıp gövdeye takıyorsun.",
        },
        {
          when: "Dördüncü hafta",
          title: "Tornalama ve sır",
          text: "Kuruyan parçaların altını tornalıyor, sır rengini seçiyorsun. Fırınlamayı biz yapıyoruz.",
        },
      ],
    },
    included: [
      "Kil ve bütün aletler",
      "Önlük",
      "İki fırınlama: bisküvi ve sır",
      "Çay, kahve ve atıştırmalık",
    ],
    preparation: [
      "Rahat bir kıyafet",
      "Kısa kesilmiş tırnaklar",
      "Uzun saç için bir toka",
    ],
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
    seats: 8,
    weekday: 6,
    sessions: 3,
    price: 5400,
    summary:
      "Çark kullanmadan, sucuk ve plaka teknikleriyle elde şekillendirme. Tabak, küçük kaplar ve kendi tasarladığın bir parça üzerinde çalışıyoruz.",
    image: handBuildingImage,
    imageAlt: "Keten örtü üstünde el yapımı tabak ve kaseler",
    program: {
      title: "Üç haftada neler yapıyoruz?",
      steps: [
        {
          when: "İlk hafta",
          title: "Kil hazırlama ve sucuk tekniği",
          text: "Kili yoğuruyor, sucukları üst üste ekleyerek küçük bir kap yapıyorsun.",
        },
        {
          when: "İkinci hafta",
          title: "Plaka tekniği",
          text: "Kili plaka halinde açıp tabak formu veriyorsun.",
        },
        {
          when: "Üçüncü hafta",
          title: "Kendi tasarımın",
          text: "Kendi tasarladığın parçayı şekillendiriyor, yüzeyini tamamlıyorsun. Fırınlamayı biz yapıyoruz.",
        },
      ],
    },
    included: [
      "Kil ve bütün aletler",
      "Önlük",
      "İki fırınlama: bisküvi ve sır",
      "Çay, kahve ve atıştırmalık",
    ],
    preparation: [
      "Rahat bir kıyafet",
      "Kısa kesilmiş tırnaklar",
      "Uzun saç için bir toka",
    ],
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
    seats: 6,
    weekday: 6,
    sessions: 1,
    price: 2400,
    summary:
      "Bisküvi pişirimi yapılmış parçalar üzerinde sır uygulama, renk katmanlama ve daldırma teknikleri. Kendi bisküvi parçalarını da getirebilirsin.",
    image: glazingImage,
    imageAlt: "Rafta sırlı kupalar",
    program: {
      title: "Dört saatte neler yapıyoruz?",
      steps: [
        {
          when: "İlk saat",
          title: "Sırları tanıma",
          text: "Sır türlerini ve pişince nasıl değiştiklerini örnekler üzerinde inceliyoruz.",
        },
        {
          when: "İkinci ve üçüncü saat",
          title: "Sır uygulama",
          text: "Bisküvi parçalarda daldırma ve renk katmanlama çalışıyorsun.",
        },
        {
          when: "Son saat",
          title: "Fırına hazırlık",
          text: "Parçaların tabanını temizleyip sır pişirimine hazırlıyorsun.",
        },
      ],
    },
    included: [
      "Bisküvi parçalar, sırlar ve fırçalar",
      "Önlük",
      "Sır pişirimi",
      "Çay, kahve ve atıştırmalık",
    ],
    preparation: [
      "Rahat bir kıyafet",
      "Uzun saç için bir toka",
      "Varsa kendi bisküvi parçaların",
    ],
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
    seats: 8,
    weekday: 5,
    sessions: 1,
    price: 1200,
    summary:
      "Temel elle şekillendirme teknikleriyle çocuklar kendi kaselerini ve küçük figürlerini yapıyor. Parçalar fırınlandıktan sonra teslim ediliyor.",
    image: kidsImage,
    imageAlt: "Çocuk atölyesinde yapılmış küçük kaseler",
    program: {
      title: "İki saatte neler yapıyoruz?",
      steps: [
        {
          when: "İlk yarım saat",
          title: "Kille tanışma",
          text: "Kili yoğurmayı ve temel şekilleri deniyoruz.",
        },
        {
          when: "Sonraki bir saat",
          title: "Kase ve figür",
          text: "Her çocuk kendi kasesini ve küçük bir figür yapıyor.",
        },
        {
          when: "Son yarım saat",
          title: "Birlikte inceleme",
          text: "Ebeveynler katılıyor, çalışmalara birlikte bakıyoruz.",
        },
      ],
    },
    included: [
      "Kil ve bütün aletler",
      "Önlük",
      "İki fırınlama: bisküvi ve sır",
      "Meyve suyu ve atıştırmalık",
    ],
    preparation: [
      "Kirlenebilecek rahat bir kıyafet",
      "Uzun saç için bir toka",
      "Son yarım saat için bir ebeveyn",
    ],
  },
];
