import { Button } from "@app/components";

const CustomOrder: React.FC = () => {
  return (
    <section className="bg-espresso text-cream">
      <div className="mx-auto grid max-w-page items-start gap-x-[clamp(32px,5vw,80px)] gap-y-8 px-gutter py-[clamp(72px,9vw,128px)] desktop:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex reveal flex-col gap-3.5">
          <span className="text-[13px] tracking-[0.08em] text-muted-light uppercase">
            (Siparişe özel)
          </span>
          <h2 className="font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.1] font-light tracking-[-0.01em]">
            Aradığını <span className="whitespace-nowrap">bulamadın mı?</span>
          </h2>
        </div>

        <div className="flex reveal flex-col items-start gap-6 pt-1.5">
          <p className="max-w-140 text-[17px] leading-[1.65] text-cream-dim">
            Farklı bir renk, ölçü ya da adet isteyebilirsin. Kafe ve restoranlar
            için küçük seriler de üretiyoruz; üretim parçaya göre üç ila beş
            hafta sürüyor.
          </p>
          <Button href="/contact" title="Bize yaz" variant="outline-light" />
        </div>
      </div>
    </section>
  );
};

export default CustomOrder;
