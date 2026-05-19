import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

interface ChildrenProps {
  children: ReactNode;
}

export function MenuLink({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & ChildrenProps) {
  return (
    <a {...props} className="menu-link">
      {children}
    </a>
  );
}

export function PillLink({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & ChildrenProps) {
  return (
    <a {...props} className="pill-link">
      <span aria-hidden="true" className="pill-link__arrow">
        -&gt;
      </span>
      <span>{children}</span>
    </a>
  );
}

type ToggleButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  ChildrenProps & {
    active: boolean;
  };

export function ToggleButton({ active, children, ...props }: ToggleButtonProps) {
  return (
    <button {...props} type="button" aria-pressed={active} className="toggle-button">
      {children}
    </button>
  );
}

export function TextButton({ children, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & ChildrenProps) {
  return (
    <button {...props} type="button" className="text-button">
      {children}
    </button>
  );
}
