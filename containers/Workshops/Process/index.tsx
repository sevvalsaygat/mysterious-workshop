const STEPS = [
  {
    title: "Kayıt",
    text: "Kurs sayfasından uygun tarihi seç ve kayıt formunu doldur. En geç bir iş günü içinde dönüş yapıyoruz; ödeme ilk derste alınır.",
  },
  {
    title: "Kurs",
    text: "Kil, ekipman ve önlük atölyede hazır. Rahat bir kıyafetle gelmen yeterli.",
  },
  {
    title: "Teslim",
    text: "Parçalar kurutulup bisküvi ve sır pişirimlerinden geçtikten sonra, yaklaşık üç hafta içinde teslim edilir.",
  },
];

const Process: React.FC = () => {
  return (
    <section className="bg-cream text-earth">
      {/* No top padding: continues the cream section of the list above */}
      <div className="mx-auto flex max-w-page flex-col gap-[clamp(40px,5vw,64px)] px-gutter pb-[clamp(72px,9vw,128px)]">
        <div className="flex reveal flex-col gap-3.5">
          <span className="text-[13px] tracking-[0.08em] text-muted uppercase">
            (Nasıl işliyor)
          </span>
          <h2 className="font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.1] font-light tracking-[-0.01em]">
            Kayıttan teslime kadar
          </h2>
        </div>

        <ol className="grid gap-x-[clamp(24px,3vw,48px)] gap-y-10 desktop:grid-cols-3">
          {STEPS.map((step) => (
            <li
              key={step.title}
              className="flex reveal flex-col gap-3.5 border-t border-earth/25 pt-5"
            >
              <h3 className="font-serif text-[clamp(22px,2vw,28px)] leading-[1.15]">
                {step.title}
              </h3>
              <p className="leading-[1.65] text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Process;
