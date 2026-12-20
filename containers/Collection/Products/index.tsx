import Image from "next/image";
import Link from "next/link";

import cn from "classnames";

import { PRODUCT_CATEGORIES, PRODUCTS } from "@app/data";

import styles from "./Products.module.css";

const FILTERS = [{ value: "all", label: "Tümü" }, ...PRODUCT_CATEGORIES];

const Products: React.FC = () => {
  return (
    <section className={cn("bg-cream text-earth", styles.products)}>
      <div className="mx-auto flex max-w-page flex-col gap-[clamp(32px,4vw,48px)] px-gutter py-[clamp(72px,9vw,128px)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <fieldset className="flex min-w-0 flex-wrap gap-2.5">
            <legend className="sr-only">Kategoriye göre süz</legend>
            {FILTERS.map((filter) => (
              <label
                key={filter.value}
                className="relative cursor-pointer rounded-full border border-earth/35 px-4.5 py-2.5 text-sm transition-colors duration-250 has-checked:border-earth has-checked:bg-earth has-checked:text-cream has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-terracotta"
              >
                <input
                  type="radio"
                  name="category"
                  value={filter.value}
                  defaultChecked={filter.value === "all"}
                  className="sr-only"
                />
                {filter.label}
              </label>
            ))}
          </fieldset>
          <p className="text-sm text-muted">Fiyat ve stok için ürünü sor.</p>
        </div>

        <ul
          aria-label="Ürünler"
          className="grid grid-cols-2 gap-x-[clamp(16px,2vw,28px)] gap-y-14 desktop:grid-cols-4"
        >
          {PRODUCTS.map((product) => (
            <li
              key={product.slug}
              data-category={product.category}
              className="flex flex-col gap-3"
            >
              <div className="relative aspect-4/5 overflow-hidden rounded-2xl bg-sand">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1440px) 325px, (min-width: 900px) 23vw, 46vw"
                  className="object-cover"
                />
              </div>
              <h2 className="pt-1 font-serif text-[clamp(20px,1.8vw,24px)]">
                {product.name}
              </h2>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 text-sm">
                <span className="text-muted">
                  {product.type} · {product.size}
                </span>
                <Link
                  href={`/contact?product=${product.slug}`}
                  aria-label={`Bu ürünü sor: ${product.name}`}
                  className="group link-underline font-semibold whitespace-nowrap"
                >
                  Bu ürünü sor{" "}
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Products;
