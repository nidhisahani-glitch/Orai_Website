import { PresetNavLink } from '../_shared/components/PresetNavLink';

export function ToonLink({
  route,
  children,
  className,
}: {
  route: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <PresetNavLink
      target={{ kind: 'route', path: route }}
      className={className}
    >
      {children}
    </PresetNavLink>
  );
}
