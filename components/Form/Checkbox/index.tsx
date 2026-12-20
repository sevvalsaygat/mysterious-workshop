type CheckboxPropTypes = {
  name: string;
  label: string;
  required?: boolean;
  defaultChecked?: boolean;
  error?: string;
};

const Checkbox: React.FC<CheckboxPropTypes> = ({
  name,
  label,
  required,
  defaultChecked,
  error,
}) => {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-normal text-current/80">
        <input
          type="checkbox"
          name={name}
          required={required}
          defaultChecked={defaultChecked}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          className="mt-px size-4.5 flex-none accent-terracotta"
        />
        {label}
      </label>
      {error && (
        <p id={`${name}-error`} className="text-[13px] font-semibold">
          {error}
        </p>
      )}
    </div>
  );
};

export default Checkbox;
