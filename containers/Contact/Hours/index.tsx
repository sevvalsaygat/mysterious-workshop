import HoursList from "../HoursList";

const Hours: React.FC = () => {
  return (
    <section id="hours" className="bg-espresso text-cream">
      <div className="mx-auto grid max-w-page items-start gap-x-[clamp(32px,5vw,80px)] gap-y-8 px-gutter py-[clamp(72px,9vw,128px)] desktop:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex reveal flex-col gap-4.5">
          <span className="text-[13px] tracking-[0.08em] text-muted-light uppercase">
            (Çalışma saatleri)
          </span>
          <h2 className="font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.1] font-light tracking-[-0.01em]">
            Haftanın beş <span className="whitespace-nowrap">günü açığız.</span>
          </h2>
          <p className="max-w-100 text-[17px] leading-[1.65] text-cream-dim">
            Resmî tatillerde kapalıyız. Kursların gün ve saatleri kendi
            sayfalarında yazıyor.
          </p>
        </div>
        <HoursList />
      </div>
    </section>
  );
};

export default Hours;
