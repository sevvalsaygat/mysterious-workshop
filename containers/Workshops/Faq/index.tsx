import { Button } from "@app/components";
import { WORKSHOP_FAQ } from "@app/data";

const Faq: React.FC = () => {
  return (
    <section className="bg-espresso text-cream">
      <div className="mx-auto grid max-w-page items-start gap-x-[clamp(32px,5vw,80px)] gap-y-8 px-gutter py-[clamp(72px,9vw,128px)] desktop:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex reveal flex-col items-start gap-5">
          <span className="text-[13px] tracking-[0.08em] text-muted-light uppercase">
            (Sorular)
          </span>
          <h2 className="font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.1] font-light tracking-[-0.01em]">
            Sık sorulan sorular
          </h2>
          <p className="max-w-100 text-[17px] leading-[1.65] text-cream-dim">
            Sana en uygun kursu birlikte belirleyebiliriz. Sorunun cevabı burada
            yoksa bize yaz.
          </p>
          <Button href="/contact" title="Bize yaz" variant="outline-light" />
        </div>

        {/* Native details/summary: opens, closes and works with the keyboard without JS */}
        <div className="divide-y divide-cream/20 border-y border-cream/20">
          {WORKSHOP_FAQ.map((item, index) => (
            <details key={item.question} open={index === 0} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5.5 font-serif text-[clamp(20px,1.8vw,24px)] [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden="true"
                  className="flex-none font-sans text-[22px] font-light transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pr-12 pb-6 leading-[1.65] text-cream-dim">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
