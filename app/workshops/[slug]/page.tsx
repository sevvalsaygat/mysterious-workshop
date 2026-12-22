import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Workshops } from "@app/containers";
import { WORKSHOPS } from "@app/data";

type WorkshopPagePropTypes = PageProps<"/workshops/[slug]">;

const findWorkshop = (slug: string) =>
  WORKSHOPS.find((workshop) => workshop.slug === slug);

// All workshop pages are built ahead of time.
export const generateStaticParams = () =>
  WORKSHOPS.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({
  params,
}: WorkshopPagePropTypes): Promise<Metadata> => {
  const workshop = findWorkshop((await params).slug);

  if (!workshop) {
    return { title: "Sayfa bulunamadı", alternates: { canonical: null } };
  }

  return { title: workshop.name, description: workshop.summary };
};

const WorkshopPage = async ({ params }: WorkshopPagePropTypes) => {
  const workshop = findWorkshop((await params).slug);

  if (!workshop) notFound();

  return (
    <>
      <Workshops.DetailIntro workshop={workshop} />
      <section className="bg-cream text-earth">
        <div className="mx-auto grid max-w-page items-start gap-x-[clamp(40px,5vw,88px)] gap-y-14 px-gutter py-[clamp(72px,9vw,128px)] desktop:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Workshops.Program workshop={workshop} />
          <Workshops.Booking workshop={workshop} />
        </div>
      </section>
      <Workshops.Others currentSlug={workshop.slug} />
    </>
  );
};

export default WorkshopPage;
