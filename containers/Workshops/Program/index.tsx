import type { Workshop } from "@app/types";

type ProgramPropTypes = { workshop: Workshop };

const EYEBROW_CLASSES = "text-[13px] tracking-[0.08em] text-muted uppercase";

const Program: React.FC<ProgramPropTypes> = ({ workshop }) => {
  const lists = [
    { title: "(Fiyata dahil)", items: workshop.included },
    { title: "(Hazırlık)", items: workshop.preparation },
  ];

  return (
    <div className="flex flex-col gap-[clamp(56px,6vw,88px)]">
      <div className="flex flex-col gap-7">
        <div className="flex flex-col gap-3.5">
          <span className={EYEBROW_CLASSES}>(Program)</span>
          <h2 className="font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.1] font-light tracking-[-0.01em]">
            {workshop.program.title}
          </h2>
        </div>

        <ol className="divide-y divide-earth/20 border-y border-earth/20">
          {workshop.program.steps.map((step) => (
            <li
              key={step.when}
              className="grid grid-cols-[minmax(120px,2fr)_minmax(0,5fr)] gap-x-6 gap-y-2 py-6 max-[560px]:grid-cols-1"
            >
              <span className="pt-1 text-sm font-semibold text-olive-text">
                {step.when}
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-serif text-[clamp(22px,2vw,28px)] leading-[1.15]">
                  {step.title}
                </h3>
                <p className="leading-[1.6] text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="grid gap-10 min-[640px]:grid-cols-2">
        {lists.map((list) => (
          <div key={list.title} className="flex flex-col gap-4.5">
            <h3 className={EYEBROW_CLASSES}>{list.title}</h3>
            <ul className="divide-y divide-earth/20 border-y border-earth/20">
              {list.items.map((item) => (
                <li key={item} className="flex items-center gap-3 py-3.5">
                  <span
                    aria-hidden="true"
                    className="size-1.5 flex-none rounded-full bg-olive"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Program;
