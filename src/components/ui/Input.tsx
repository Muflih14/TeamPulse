import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function Input({ label, id, className = "", ...props }: InputProps) {
  const inputId = id ?? props.name;
  return (
    <label className="flex flex-col gap-1.5">
      <span className="field-label">{label}</span>
      <input
        id={inputId}
        className={`body-sm rounded-md border border-line bg-white px-3 py-2 outline-none ring-accent focus:ring-2 ${className}`}
        {...props}
      />
    </label>
  );
}
