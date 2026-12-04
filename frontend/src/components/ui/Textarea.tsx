import type { TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export function Textarea({
  label,
  id,
  className = "",
  ...props
}: TextareaProps) {
  const textareaId = id ?? props.name;
  return (
    <label className="flex flex-col gap-1.5">
      <span className="field-label">{label}</span>
      <textarea
        id={textareaId}
        className={`body-sm min-h-24 rounded-md border border-line bg-white px-3 py-2 outline-none ring-accent focus:ring-2 ${className}`}
        {...props}
      />
    </label>
  );
}
