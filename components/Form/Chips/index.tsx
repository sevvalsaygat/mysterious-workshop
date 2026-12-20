import cn from "classnames";

type ChipsPropTypes = {
  name: string;
  legend: string;
  hideLegend?: boolean; // only for screen readers
  options: { value: string; label: string }[];
  defaultValue: string;
};

// Pill-shaped radio buttons: one choice, arrow keys work, no JS.
const Chips: React.FC<ChipsPropTypes> = ({
  name,
  legend,
  hideLegend,
  options,
  defaultValue,
}) => {
  return (
    <fieldset className="flex min-w-0 flex-wrap gap-2.5">
      <legend
        className={cn(
          hideLegend ? "sr-only" : "mb-3 text-[13px] text-current/80",
        )}
      >
        {legend}
      </legend>
      {options.map((option) => (
        <label
          key={option.value}
          className="relative cursor-pointer rounded-full border border-earth/35 px-4.5 py-2.5 text-sm transition-colors duration-250 has-checked:border-earth has-checked:bg-earth has-checked:text-cream has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-terracotta"
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            defaultChecked={option.value === defaultValue}
            className="sr-only"
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
};

export default Chips;
