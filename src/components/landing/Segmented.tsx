import type { ReactNode } from "react";

export default function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  className = "",
}: {
  label: string;
  value: T;
  options: { id: T; label: ReactNode }[];
  onChange: (v: T) => void;
  className?: string;
}) {
  return (
    <div className={`flex rounded-lg border border-line bg-paper p-1 ${className}`} role="group" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          className="min-h-11 flex-1 rounded-md px-3 text-[15px] font-semibold whitespace-nowrap text-muted transition-colors hover:text-ink aria-pressed:bg-white aria-pressed:text-ink aria-pressed:shadow-[0_1px_2px_rgb(28_25_23/0.18)] sm:px-4"
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
