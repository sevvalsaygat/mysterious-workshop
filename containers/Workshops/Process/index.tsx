import { Steps } from "@app/components";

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
      <div className="mx-auto max-w-page px-gutter pb-[clamp(72px,9vw,128px)]">
        <Steps
          label="(Nasıl işliyor)"
          title="Kayıttan teslime kadar"
          steps={STEPS}
        />
      </div>
    </section>
  );
};

export default Process;
