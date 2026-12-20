type TextareaPropTypes = {
  name: string;
  label: string;
  rows?: number;
  placeholder?: string;
  required?: boolean;
  defaultValue?: string;
  error?: string;
};

const Textarea: React.FC<TextareaPropTypes> = ({
  name,
  label,
  rows = 2,
  placeholder,
  required,
  defaultValue,
  error,
}) => {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-[13px] text-current/80">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={rows}
        placeholder={placeholder}
        required={required}
        defaultValue={defaultValue}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="resize-y border-b border-current/40 bg-transparent py-2.5 placeholder:text-current/60 focus:border-current focus:shadow-[0_1px_0_currentColor] focus:outline-none"
      />
      {error && (
        <p id={`${name}-error`} className="text-[13px] font-semibold">
          {error}
        </p>
      )}
    </div>
  );
};

export default Textarea;
