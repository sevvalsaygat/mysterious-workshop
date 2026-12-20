type StepsPropTypes = {
  label: string; // small line above the title: "(Nasıl işliyor)"
  title: string;
  steps: { title: string; text: string }[];
};

// Title and three short steps, for light backgrounds.
const Steps: React.FC<StepsPropTypes> = ({ label, title, steps }) => {
  return (
    <div className="flex flex-col gap-[clamp(40px,5vw,64px)]">
      <div className="flex reveal flex-col gap-3.5">
        <span className="text-[13px] tracking-[0.08em] text-muted uppercase">
          {label}
        </span>
        <h2 className="font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.1] font-light tracking-[-0.01em]">
          {title}
        </h2>
      </div>

      <ol className="grid gap-x-[clamp(24px,3vw,48px)] gap-y-10 desktop:grid-cols-3">
        {steps.map((step) => (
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
  );
};

export default Steps;
