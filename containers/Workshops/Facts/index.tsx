import cn from "classnames";

type FactsPropTypes = {
  items: { label: string; value: string }[];
  className?: string; // column count, set by the caller
  labelClassName?: string;
};

const Facts: React.FC<FactsPropTypes> = ({
  items,
  className,
  labelClassName = "text-muted",
}) => {
  return (
    <dl
      className={cn("grid gap-x-6 gap-y-4 max-[760px]:grid-cols-2", className)}
    >
      {items.map((item) => (
        <div key={item.label}>
          <dt
            className={cn(
              "text-[11px] tracking-[0.12em] uppercase",
              labelClassName,
            )}
          >
            {item.label}
          </dt>
          <dd className="mt-1.5 text-[15px] leading-[1.45]">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
};

export default Facts;
