import Image from "next/image";
import Link from "next/link";

import { PageIntro } from "@app/components";
import { formatPrice } from "@app/lib/format";
import type { Workshop } from "@app/types";

import Facts from "../Facts";

type DetailIntroPropTypes = { workshop: Workshop };

const DetailIntro: React.FC<DetailIntroPropTypes> = ({ workshop }) => {
  return (
    <PageIntro
      label={
        <Link href="/workshops" className="link-underline">
          ← Tüm atölyeler
        </Link>
      }
      note={workshop.level}
      title={workshop.name}
      lead={workshop.summary}
    >
      <div className="border-t border-cream/20 pt-6">
        <Facts
          className="grid-cols-5"
          labelClassName="text-muted-light"
          items={[
            { label: "Seviye", value: workshop.level },
            { label: "Süre", value: workshop.length },
            { label: "Gün ve saat", value: workshop.schedule },
            { label: "Kontenjan", value: workshop.capacity },
            { label: "Fiyat", value: `${formatPrice(workshop.price)} / kişi` },
          ]}
        />
      </div>

      <div className="relative mt-2 aspect-21/9 overflow-hidden rounded-2xl bg-sand">
        <Image
          src={workshop.wideImage ?? workshop.image}
          alt={workshop.imageAlt}
          fill
          priority
          placeholder="blur"
          sizes="(min-width: 1440px) 1384px, 96vw"
          className="object-cover"
        />
      </div>
    </PageIntro>
  );
};

export default DetailIntro;
