import Image from "next/image";

import { Button, WorkshopRows } from "@app/components";
import { WORKSHOPS } from "@app/data";

import workshopImage from "@/public/images/atolye-masasi.webp";

const Workshops: React.FC = () => {
  return (
    <section className="bg-cream text-earth">
      <div className="mx-auto flex max-w-page flex-col gap-[clamp(40px,5vw,64px)] px-gutter py-[clamp(72px,9vw,128px)]">
        <div className="flex reveal flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-3.5">
            <span className="text-[13px] tracking-widest text-muted uppercase">
              (Atölyeler)
            </span>
            <h2 className="font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.1] font-light tracking-[-0.01em]">
              Kendi parçanı yapmayı öğren
            </h2>
          </div>
          <Button href="/workshops" title="Tüm atölyeler" />
        </div>

        <div className="grid gap-[clamp(32px,4.5vw,64px)] desktop:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <figure className="flex flex-col gap-2.5">
            <div className="relative aspect-square min-h-80 flex-1 overflow-hidden rounded-2xl bg-sand">
              <Image
                src={workshopImage}
                alt="Atölye masasında çark ve alet kapları"
                fill
                placeholder="blur"
                sizes="(min-width: 1440px) 560px, (min-width: 900px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="text-[13px] text-muted">
              Küçük gruplar, en fazla 8 kişi
            </figcaption>
          </figure>

          <WorkshopRows label="Atölyeler" workshops={WORKSHOPS} />
        </div>
      </div>
    </section>
  );
};

export default Workshops;
