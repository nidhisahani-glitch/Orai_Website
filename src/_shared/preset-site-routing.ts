export type RouteTarget = 
  | { kind: 'route'; path: string }
  | { kind: 'external'; href: string }
  | { kind: 'anchor'; hash: string };

export function routeHref(path: string): string {
  if (!path || path === '') return '#';
  if (path.startsWith('http') || path.startsWith('#')) return path;
  return `#${path}`;
}

export function handlePresetNavClick(
  e: React.MouseEvent<HTMLAnchorElement>,
  target: RouteTarget
): void {
  if (target.kind === 'external') return;
  if (target.kind === 'anchor') return;

  e.preventDefault();
  const href = routeHref(target.path);
  if (href.startsWith('#')) {
    const hash = href.slice(1);
    if (hash === '') {
      window.location.hash = '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = hash;
    }
  }
}