import { Steps } from "@app/components";

const STEPS = [
  {
    title: "Şekillendirme",
    text: "Parçalar çarkta ya da elde şekilleniyor. Kuruması havaya göre birkaç gün sürüyor.",
  },
  {
    title: "Sırlama",
    text: "İlk fırınlamadan sonra kendi hazırladığımız sırları daldırarak ya da fırçayla uyguluyoruz.",
  },
  {
    title: "Pişirme",
    text: "İkinci fırınlama 1240 derecede yapılıyor. Fırını açtığımız gün atölyenin en sevdiğimiz günü.",
  },
];

const Story: React.FC = () => {
  return (
    <section className="bg-cream text-earth">
      <div className="mx-auto flex max-w-page flex-col gap-[clamp(72px,9vw,128px)] px-gutter py-[clamp(72px,9vw,128px)]">
        <div className="grid items-start gap-x-[clamp(32px,5vw,80px)] gap-y-8 desktop:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex reveal flex-col gap-3.5">
            <span className="text-[13px] tracking-[0.08em] text-muted uppercase">
              (Hikâye)
            </span>
            <h2 className="font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.1] font-light tracking-[-0.01em]">
              Önce kendimiz için başladık.
            </h2>
          </div>

          <div className="flex max-w-160 reveal flex-col gap-5 pt-1.5 text-[17px] leading-[1.65] text-muted">
            <p>
              2019&apos;da Moda&apos;da eski bir terzi dükkânını kiraladığımızda
              elimizde bir çark, ikinci el bir fırın ve birkaç torba kil vardı.
              Önce kendi sofralarımız için kase ve kupa yaptık; komşular sorunca
              kurslar başladı.
            </p>
            <p>
              Bugün haftanın beş günü atölyedeyiz. Ürettiğimiz her parçayı
              kendimiz şekillendiriyor, sırlıyor ve pişiriyoruz. Kurslarda da
              aynı çarkları ve aynı fırını kullanıyoruz.
            </p>
          </div>
        </div>

        <Steps
          label="(Nasıl çalışıyoruz)"
          title="Her parça üç aşamadan geçiyor."
          steps={STEPS}
        />
      </div>
    </section>
  );
};

export default Story;
