type InputPropTypes = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
  required?: boolean;
  defaultValue?: string;
  hint?: string;
  error?: string;
};

// Takes its colours from the text around it, so it works on dark and light backgrounds.
const Input: React.FC<InputPropTypes> = ({
  name,
  label,
  type = "text",
  autoComplete,
  required,
  defaultValue,
  hint,
  error,
}) => {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-[13px] text-current/80">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        defaultValue={defaultValue}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${name}-error` : hint ? `${name}-hint` : undefined
        }
        className="border-b border-current/40 bg-transparent py-2.5 focus:border-current focus:shadow-[0_1px_0_currentColor] focus:outline-none aria-invalid:border-current"
      />
      {hint && !error && (
        <p id={`${name}-hint`} className="text-[13px] text-current/80">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${name}-error`} className="text-[13px] font-semibold">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
