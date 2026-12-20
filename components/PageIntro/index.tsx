type PageIntroPropTypes = {
  label: React.ReactNode; // left of the top line: "(Atölyeler)" or a back link
  note: string; // right of the top line
  title: string;
  titleEnd?: React.ReactNode; // second, indented line of the title
  lead: string;
  actions?: React.ReactNode; // buttons under the text
  children?: React.ReactNode;
};

// Dark opening section shared by all inner pages: top line, giant title, short text.
const PageIntro: React.FC<PageIntroPropTypes> = ({
  label,
  note,
  title,
  titleEnd,
  lead,
  actions,
  children,
}) => {
  return (
    <section className="bg-espresso text-cream">
      <div className="mx-auto flex max-w-page flex-col gap-[clamp(28px,3vw,44px)] px-gutter pt-[clamp(40px,5vw,72px)] pb-[clamp(72px,8vw,112px)]">
        <div className="flex flex-wrap justify-between gap-x-4 gap-y-2 border-t border-cream/30 pt-3.5 text-[13px] tracking-[0.08em] text-muted-light uppercase">
          <span>{label}</span>
          <span>{note}</span>
        </div>

        {/* 10.3vw on phones: the longest two-line title of the site still fits on two lines */}
        <h1 className="animate-rise font-serif text-[min(max(8.5vw,min(10.3vw,56px)),128px)] leading-[0.98] font-light tracking-[-0.03em]">
          <span className="block">{title}</span>
          {titleEnd && <span className="block pl-[1.4em]">{titleEnd}</span>}
        </h1>

        <div className="grid desktop:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] desktop:gap-x-[clamp(32px,5vw,80px)]">
          <p className="max-w-135 animate-rise-1 text-[17px] leading-[1.65] text-cream-dim desktop:col-start-2">
            {lead}
          </p>
          {actions && (
            <div className="mt-6 flex animate-rise-1 flex-wrap gap-3 desktop:col-start-2">
              {actions}
            </div>
          )}
        </div>

        {children}
      </div>
    </section>
  );
};

export default PageIntro;
