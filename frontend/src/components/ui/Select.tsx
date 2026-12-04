import type { SelectHTMLAttributes } from "react";

interface Option {
  value: string;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: Option[];
  placeholder?: string;
}

export function Select({
  label,
  options,
  placeholder,
  id,
  className = "",
  ...props
}: SelectProps) {
  const selectId = id ?? props.name;
  return (
    <label className="flex flex-col gap-1.5">
      <span className="field-label">{label}</span>
      <select
        id={selectId}
        className={`body-sm rounded-md border border-line bg-white px-3 py-2 outline-none ring-accent focus:ring-2 ${className}`}
        {...props}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
