import type { ReactNode } from "react";

interface SectionHeaderProps {
  indexLabel: string;
  title: string;
  description?: string;
  action?: ReactNode;
  dark?: boolean;
}

export function SectionHeader({
  indexLabel,
  title,
  description,
  action,
  dark = false,
}: SectionHeaderProps) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-3">
        <p
          className={`text-meta ${
            dark ? "text-dark-muted" : "text-ink-muted"
          }`}
        >
          {indexLabel}
        </p>
      </div>
      <div className="lg:col-span-6">
        <h2
          className={`text-editorial-h2 ${
            dark ? "text-dark-ink" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={`mt-4 max-w-[54ch] text-base leading-relaxed ${
              dark ? "text-dark-muted" : "text-ink-secondary"
            }`}
          >
            {description}
          </p>
        ) : null}
      </div>
      <div className="lg:col-span-3 lg:flex lg:justify-end">{action}</div>
    </div>
  );
}
