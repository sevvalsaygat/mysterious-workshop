import Image from "next/image";

import cn from "classnames";

import wheelImage from "@/public/images/cark-kase.webp";
import kilnImage from "@/public/images/firin.webp";
import shelfImage from "@/public/images/raf-kaseler.webp";

const PHOTOS = [
  {
    image: wheelImage,
    alt: "Çarkta şekillenen bir form",
    caption: "Çark başında",
    position: "object-[60%_50%]",
    sizes: "(min-width: 1440px) 560px, (min-width: 900px) 40vw, 96vw",
  },
  {
    image: kilnImage,
    alt: "Fırın tuğlaları üstünde yeni pişmiş kupalar",
    caption: "Fırın günü",
    position: "object-[45%_50%]",
    sizes: "(min-width: 1440px) 450px, (min-width: 900px) 32vw, 96vw",
  },
  {
    image: shelfImage,
    alt: "Ahşap raflarda sırlanmayı bekleyen kaseler",
    caption: "Sırlanmayı bekleyenler",
    position: "object-center",
    sizes: "(min-width: 1440px) 340px, (min-width: 900px) 24vw, 96vw",
  },
];

const Moments: React.FC = () => {
  return (
    <section className="bg-espresso text-cream">
      <div className="mx-auto flex max-w-page flex-col gap-[clamp(32px,4vw,48px)] px-gutter py-[clamp(72px,9vw,128px)]">
        <div className="flex reveal flex-col gap-3.5">
          <span className="text-[13px] tracking-[0.08em] text-muted-light uppercase">
            (Atölyeden kareler)
          </span>
          <h2 className="font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.1] font-light tracking-[-0.01em]">
            Bir haftanın içinden
          </h2>
        </div>

        <div className="grid gap-x-[clamp(16px,2vw,28px)] gap-y-8 desktop:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,3fr)]">
          {PHOTOS.map((photo) => (
            <figure
              key={photo.caption}
              className="flex reveal flex-col gap-2.5"
            >
              <div className="relative overflow-hidden rounded-2xl bg-sand max-desktop:aspect-4/3 desktop:h-[clamp(260px,30vw,440px)]">
                <Image
                  src={photo.image}
                  alt={photo.alt}
                  fill
                  placeholder="blur"
                  sizes={photo.sizes}
                  className={cn("object-cover", photo.position)}
                />
              </div>
              <figcaption className="text-[13px] text-muted-light">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Moments;
