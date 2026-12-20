import Image from "next/image";

import { Button } from "@app/components";
import { WORKSHOPS } from "@app/data";
import { formatPrice } from "@app/lib/format";

import Facts from "../Facts";

const List: React.FC = () => {
  return (
    <section className="bg-cream text-earth">
      <div className="mx-auto max-w-page px-gutter pt-[clamp(32px,4vw,56px)] pb-[clamp(72px,9vw,128px)]">
        <div className="divide-y divide-earth/20 border-y border-earth/20">
          {WORKSHOPS.map((workshop) => (
            <article
              key={workshop.slug}
              className="grid items-center gap-x-[clamp(28px,4vw,64px)] gap-y-7 py-[clamp(40px,5vw,64px)] desktop:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
            >
              <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-sand">
                <Image
                  src={workshop.image}
                  alt={workshop.imageAlt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1440px) 550px, (min-width: 900px) 39vw, 96vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col gap-5">
                <span className="text-[13px] font-semibold tracking-[0.08em] text-olive-text uppercase">
                  {workshop.level}
                </span>
                <h2 className="font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.1] font-light tracking-[-0.01em]">
                  {workshop.name}
                </h2>
                <p className="max-w-140 text-[17px] leading-[1.65] text-muted">
                  {workshop.summary}
                </p>

                <Facts
                  className="grid-cols-3"
                  items={[
                    { label: "Süre", value: workshop.length },
                    { label: "Gün ve saat", value: workshop.schedule },
                    { label: "Kontenjan", value: workshop.capacity },
                  ]}
                />

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-earth/20 pt-5">
                  <span className="whitespace-nowrap">
                    <strong className="text-xl">
                      {formatPrice(workshop.price)}
                    </strong>{" "}
                    <span className="text-sm text-muted">/ kişi</span>
                  </span>
                  <div className="flex flex-wrap gap-3">
                    <Button
                      href={`/workshops/${workshop.slug}`}
                      title="Detaylar"
                      ariaLabel={`Detaylar: ${workshop.name}`}
                    />
                    <Button
                      href={`/workshops/${workshop.slug}#booking`}
                      title="Yer ayırt"
                      ariaLabel={`Yer ayırt: ${workshop.name}`}
                      variant="terracotta"
                    />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default List;
