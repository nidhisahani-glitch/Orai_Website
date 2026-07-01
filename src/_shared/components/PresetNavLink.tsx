import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { handlePresetNavClick, routeHref } from '../preset-site-routing';

type Target =
  | { kind: 'route'; path: string }
  | { kind: 'external'; href: string }
  | { kind: 'anchor'; hash: string };

type PresetNavLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target'> & {
  target: Target;
  children: ReactNode;
};

export function PresetNavLink({ target, children, onClick, style, ...rest }: PresetNavLinkProps) {
  const href = target.kind === 'external' ? target.href : routeHref(target.kind === 'route' ? target.path : target.hash);

  return (
    <a
      href={href}
      onClick={(e) => {
        if (target.kind === 'route') handlePresetNavClick(e, target);
        onClick?.(e);
      }}
      style={style}
      {...rest}
    >
      {children}
    </a>
  );
}
