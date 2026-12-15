import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-1.5 text-xs text-[#556B73] dark:text-[#8DA9B3]"
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={item.label}>
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
            {isLast || !item.to ? (
              <span className="font-semibold text-[#172C35] dark:text-[#EAF5F6]" aria-current="page">
                {item.label}
              </span>
            ) : (
              <Link
                to={item.to}
                className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors"
              >
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
