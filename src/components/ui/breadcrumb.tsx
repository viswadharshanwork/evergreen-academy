import React from 'react';
import { Link } from 'react-router-dom';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center justify-center gap-2 text-xs font-semibold tracking-widest uppercase text-white/70 mb-4">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <React.Fragment key={index}>
            {index > 0 && <span className="text-white/40 font-light select-none">›</span>}
            
            {isLast || !item.href ? (
              <span className="text-white font-bold select-none">{item.label}</span>
            ) : (
              <Link 
                to={item.href} 
                className="text-white/70 hover:text-white transition-colors duration-200 no-underline"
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
