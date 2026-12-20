import { Suspense } from "react";

import { OpenStatus } from "@app/components";
import { SITE } from "@app/constants";
import { PRODUCTS } from "@app/data";

import ContactForm from "../ContactForm";
import Message from "../Message";

const { district, city } = SITE.address;

const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${district}, ${city}`)}`;

const LINK_CLASSES = "group link-underline self-start text-sm font-semibold";
const ARROW_CLASSES =
  "inline-block transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5";

type BlockPropTypes = { label: string; children: React.ReactNode };

const Block: React.FC<BlockPropTypes> = ({ label, children }) => {
  return (
    <div className="flex flex-col gap-2.5 py-5.5 text-[17px] leading-[1.55]">
      <h2 className="text-[11px] tracking-[0.12em] text-muted uppercase">
        {label}
      </h2>
      {children}
    </div>
  );
};

const Info: React.FC = () => {
  return (
    <section className="bg-cream text-earth">
      <div className="mx-auto grid max-w-page items-start gap-x-[clamp(32px,5vw,80px)] gap-y-14 px-gutter py-[clamp(72px,9vw,128px)] desktop:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        {/* The page is static: the plain form is in the HTML, the product is added in the browser */}
        <Suspense fallback={<ContactForm />}>
          <Message
            products={PRODUCTS.map(({ slug, name }) => ({ slug, name }))}
          />
        </Suspense>

        <div className="divide-y divide-earth/20 border-y border-earth/20">
          <Block label="Adres">
            <address className="not-italic">
              {district}
              <br />
              {city}
            </address>
            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK_CLASSES}
            >
              Haritada aç{" "}
              <span aria-hidden="true" className={ARROW_CLASSES}>
                ↗
              </span>
            </a>
          </Block>

          <Block label="Nasıl gelinir">
            <p>
              Kadıköy iskelesinden yaklaşık 15 dakikalık bir yürüyüş. Nostaljik
              tramvayla da gelebilirsin.
            </p>
          </Block>

          <Block label="Bugün">
            <OpenStatus />
            <a href="#hours" className={LINK_CLASSES}>
              Tüm saatler <span aria-hidden="true">↓</span>
            </a>
          </Block>

          <Block label="Sosyal medya">
            <p>Atölyeden kareler ve yeni parçalar</p>
            {/* Fictional brand: looks like a link, but goes nowhere */}
            <span className={`${LINK_CLASSES} cursor-pointer`}>
              Instagram{" "}
              <span aria-hidden="true" className={ARROW_CLASSES}>
                ↗
              </span>
            </span>
          </Block>
        </div>
      </div>
    </section>
  );
};

export default Info;
