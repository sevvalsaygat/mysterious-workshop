import type { Metadata } from "next";
import Image from "next/image";

import { PageIntro } from "@app/components";
import { SITE } from "@app/constants";
import { About } from "@app/containers";

import studioImage from "@/public/images/atolye-vazolar.webp";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "Sırlı Atölye, 2019'dan beri Moda'da üreten ve kurs veren küçük bir seramik atölyesi. Hikâyemiz ve parçaların geçtiği üç aşama.",
};

const AboutPage: React.FC = () => {
  return (
    <>
      <PageIntro
        label="(Hakkımızda)"
        note={`${SITE.address.district} · 2019'dan beri`}
        title="Bir masa, bir fırın"
        titleEnd="ve küçük bir ekip."
        lead="Sırlı Atölye, kili seven üç kişinin Moda'da açtığı küçük bir seramik atölyesi. Gün içinde üretiyor, akşamları ve cumartesileri kurs veriyoruz."
      >
        <div className="relative mt-2 aspect-16/7 overflow-hidden rounded-2xl bg-sand">
          <Image
            src={studioImage}
            alt="Atölyede pişirilmeyi bekleyen vazolar"
            fill
            priority
            placeholder="blur"
            sizes="(min-width: 1440px) 1384px, 96vw"
            className="object-cover"
          />
        </div>
      </PageIntro>
      <About.Story />
      <About.Moments />
    </>
  );
};

export default AboutPage;
