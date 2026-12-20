import { Button, WorkshopRows } from "@app/components";
import { WORKSHOPS } from "@app/data";

type OthersPropTypes = { currentSlug: string };

const Others: React.FC<OthersPropTypes> = ({ currentSlug }) => {
  return (
    <section className="bg-espresso text-cream">
      <div className="mx-auto flex max-w-page flex-col gap-[clamp(32px,4vw,48px)] px-gutter py-[clamp(72px,9vw,128px)]">
        <div className="flex reveal flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-3.5">
            <span className="text-[13px] tracking-[0.08em] text-muted-light uppercase">
              (Diğer atölyeler)
            </span>
            <h2 className="font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.1] font-light tracking-[-0.01em]">
              Bunlar da ilgini çekebilir
            </h2>
          </div>
          <Button
            href="/workshops"
            title="Tüm atölyeler"
            variant="outline-light"
          />
        </div>

        <WorkshopRows
          label="Diğer atölyeler"
          tone="dark"
          workshops={WORKSHOPS.filter(({ slug }) => slug !== currentSlug)}
        />
      </div>
    </section>
  );
};

export default Others;
