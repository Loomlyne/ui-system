import * as React from 'react';
import type { BackNav, LogoVariant, Placement } from '@loomlyne/ui-system-core';
import { cx, pick, usePlacement, useUIS } from '../context';
import { Icon } from '../Icon';
import { Logo } from '../Logo';
import { IconButton, Input, Menu, type MenuItem } from '../primitives';
import { useOutside } from '../overlay';
import { Avatar } from '../Avatar';
import { A, arr, type AppUser, type NavAction, type NavLink, type NavSection, type Workspace } from './shared';

interface BaseBackProps {
  sections?: NavSection[];
  user?: AppUser | null;
  logoPlacement?: Placement;
  logoVariant?: LogoVariant;
  /** Where the logo links. Default '/'. */
  logoHref?: string;
  /** Items for the account menu that opens from the account button (sidebar foot, dock avatar). Use { separator: true } and tone: 'danger' for sign out. */
  accountMenu?: MenuItem[];
  /** Called when the account button is pressed (in addition to opening accountMenu, if any). */
  onAccount?: () => void;
  /** Start with the account menu open (static mockups and canvas boards). */
  accountMenuOpen?: boolean;
  /** Heading at the top of the account menu, e.g. the signed-in email. */
  accountMenuTitle?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

/* The account button and the menu anchored to it. A real <button> with aria-haspopup and aria-expanded when it has a menu. */
function AccountAnchor({ items, title, onAccount, defaultOpen = false, align = 'stretch', className, label, children }: { items?: MenuItem[]; title?: React.ReactNode; onAccount?: () => void; defaultOpen?: boolean; align?: 'stretch' | 'end'; className: string; label: string; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(defaultOpen);
  /* Focus moves into the menu only when a person opened it, never for a menu pinned open on a board. */
  const [byUser, setByUser] = React.useState(false);
  const btn = React.useRef<HTMLButtonElement>(null);
  const pop = React.useRef<HTMLDivElement>(null);
  const id = React.useId();
  const has = !!(items && items.length);
  useOutside([btn, pop], open, () => setOpen(false));
  const close = () => { setOpen(false); btn.current?.focus({ preventScroll: true }); };
  return (
    <div className={cx('uis-anchor', align === 'end' && 'uis-anchor--end')}>
      <button
        ref={btn} type="button" className={className} aria-label={align === 'end' ? label : undefined}
        aria-haspopup={has ? 'menu' : undefined} aria-expanded={has ? open : undefined} aria-controls={has && open ? id : undefined}
        onClick={() => { onAccount?.(); if (has) { setByUser(true); setOpen((o) => !o); } }}
        onKeyDown={(e) => { if (has && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); setByUser(true); setOpen(true); } }}
      >{children}</button>
      {has && open ? (
        <div ref={pop} id={id} className="uis-float uis-anchor__menu">
          <Menu items={items!} label={label} title={title} autoFocus={byUser} onClose={close} />
        </div>
      ) : null}
    </div>
  );
}

const initialsOf = (name: string) => (name.replace(/[^\p{L}\p{N}\s]/gu, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('') || '·').toUpperCase();

/* ---------- Sidebar ---------- */
export interface AppSidebarProps extends BaseBackProps {
  workspace?: Workspace | null;
  search?: boolean | string;
  footer?: React.ReactNode;
  /** Whether the sidebar is collapsed; sets the toggle's label and aria-expanded. Your app applies the layout. */
  collapsed?: boolean;
  /** Shows the collapse toggle in the head. Without it no toggle renders (never a dead control). */
  onCollapse?: () => void;
}
export function AppSidebar({ sections, user, workspace, search = true, logoPlacement, logoVariant, logoHref = '/', accountMenu, accountMenuTitle, onAccount, accountMenuOpen, footer, collapsed, onCollapse, className, style }: AppSidebarProps) {
  const { brand } = useUIS();
  const placement = usePlacement(logoPlacement);
  const variant = pick(logoVariant, brand.variant === 'stacked' ? 'lockup' : brand.variant);
  return (
    <aside className={cx('uis-sidebar', className)} style={style} aria-label="Sidebar" data-collapsed={collapsed || undefined}>
      <div className="uis-sidebar__head" data-placement={placement}>
        <Logo variant={variant} size="sm" href={logoHref} />
        {onCollapse && placement !== 'center' ? <IconButton icon="sidebar" label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} expanded={!collapsed} onClick={onCollapse} /> : null}
      </div>
      {workspace && !user ? (
        <button type="button" className="uis-workspace">
          <span className="uis-workspace__glyph">{workspace.initials ?? initialsOf(workspace.name)}</span>
          <span className="uis-workspace__meta">
            <span className="uis-workspace__name">{workspace.name}</span>
            {workspace.plan ? <span className="uis-workspace__plan">{workspace.plan}</span> : null}
          </span>
          <Icon name="chevrons-updown" size={16} style={{ color: 'var(--uis-ink-3)' }} />
        </button>
      ) : null}
      {search ? <Input size="sm" variant="search" icon="search" placeholder={typeof search === 'string' ? search : 'Search'} kbd="⌘K" aria-label="Search" /> : null}
      {arr(sections).map((s, i) => (
        <nav key={i} className="uis-navgroup" aria-label={s.label ?? 'Navigation'}>
          {s.label ? <span className="uis-navgroup__label">{s.label}</span> : null}
          {arr(s.items).map((it, j) => (
            <A key={j} link={it} className="uis-navitem">
              <Icon name={it.icon ?? 'grid'} />{it.label}
              {it.badge !== undefined && it.badge !== '' ? <span className="uis-navitem__badge">{it.badge}</span> : null}
            </A>
          ))}
        </nav>
      ))}
      {footer}
      {user ? (
        <AccountAnchor items={accountMenu} title={accountMenuTitle} onAccount={onAccount} defaultOpen={accountMenuOpen} className="uis-sidebar__foot uis-account" label="Account and workspace">
          <Avatar size="sm" decorative name={user.name} initials={user.initials} src={user.src} />
          <span className="uis-user">
            <span className="uis-user__name">{user.name}</span>
            <span className="uis-user__meta">{workspace ? [workspace.name, workspace.plan].filter(Boolean).join(' · ') : user.meta}</span>
          </span>
          <Icon name="chevrons-updown" size={16} style={{ color: 'var(--uis-ink-3)' }} />
        </AccountAnchor>
      ) : null}
    </aside>
  );
}

/* ---------- Rail: icon-only, tooltips on hover ---------- */
export interface AppRailProps extends BaseBackProps {
  footerItems?: NavLink[];
  /** Label of an item whose tooltip is pinned open (for static mockups). */
  tip?: string;
}
const RailItem = ({ it, tip }: { it: NavLink; tip?: string }) => (
  <A link={it} className="uis-railitem" title={it.label}>
    <Icon name={it.icon ?? 'grid'} />
    {it.badge !== undefined && it.badge !== '' ? <span className="uis-dot" /> : null}
    <span className="uis-tooltip" data-show={tip === it.label || undefined}>{it.label}</span>
  </A>
);
export function AppRail({ sections, user, footerItems, tip, logoHref = '/', className, style }: AppRailProps) {
  return (
    <aside className={cx('uis-rail', className)} style={style} aria-label="Sidebar">
      <div className="uis-rail__head"><Logo variant="mark" size="sm" href={logoHref} /></div>
      {arr(sections).map((s, i) => (
        <React.Fragment key={i}>
          {i > 0 ? <hr className="uis-divider" style={{ width: 28, margin: '6px 0' }} /> : null}
          <nav className="uis-rail__group" aria-label={s.label ?? 'Navigation'}>{arr(s.items).map((it, j) => <RailItem key={j} it={it} tip={tip} />)}</nav>
        </React.Fragment>
      ))}
      <div className="uis-rail__foot">
        {arr(footerItems).map((it, j) => <RailItem key={j} it={it} tip={tip} />)}
        {user ? <Avatar size="sm" name={user.name} initials={user.initials} src={user.src} /> : null}
      </div>
    </aside>
  );
}

/* ---------- Topbar: horizontal app header with tabs ---------- */
export interface AppTopbarProps extends BaseBackProps {
  links?: NavLink[];
  actions?: NavAction[];
  search?: boolean | string;
}
export function AppTopbar({ links, sections, actions, user, search = true, logoPlacement, logoVariant, logoHref = '/', className, style }: AppTopbarProps) {
  const { brand } = useUIS();
  const placement = usePlacement(logoPlacement);
  const L = links ?? arr(sections).flatMap((s) => arr(s.items)).slice(0, 6);
  const variant = pick(logoVariant, brand.variant === 'stacked' ? 'lockup' : brand.variant);
  const logo = <Logo variant={variant} size="sm" href={logoHref} />;
  const nav = <nav className="uis-topbar__nav" aria-label="Main">{L.map((l, i) => <A key={i} link={l} className="uis-navlink">{l.label}</A>)}</nav>;
  const end = (
    <div className="uis-topbar__end">
      {search ? <Input className="uis-topbar__search" size="sm" variant="search" icon="search" placeholder={typeof search === 'string' ? search : 'Search'} kbd="⌘K" aria-label="Search" /> : null}
      {arr(actions).map((a, i) => <IconButton key={i} icon={a.icon} label={a.label} count={a.count} dot={a.dot} href={a.href} />)}
      {user ? <Avatar size="sm" name={user.name} initials={user.initials} src={user.src} style={{ marginInlineStart: 6 }} /> : null}
    </div>
  );
  return (
    <header className={cx('uis-topbar', className)} style={style} data-placement={placement === 'center' ? 'center' : undefined}>
      {placement === 'center' ? <>{nav}{logo}{end}</> : placement === 'right' ? <>{nav}{end}<span style={{ marginInlineStart: 12 }}>{logo}</span></> : <>{logo}<span className="uis-navsep" />{nav}{end}</>}
    </header>
  );
}

/* ---------- Dock: floating command dock for canvas-style apps ---------- */
export interface AppDockProps extends BaseBackProps {
  items?: NavLink[];
  search?: boolean | string;
  tip?: string;
}
export function AppDock({ items, sections, user, search = true, tip, logoHref = '/', accountMenu, accountMenuTitle, onAccount, accountMenuOpen, className, style }: AppDockProps) {
  const I = items ?? arr(sections).flatMap((s) => arr(s.items)).slice(0, 7);
  return (
    <div className={cx('uis-appdocklayer', className)} style={style}>
      <nav className="uis-float uis-appdock" aria-label="Main">
        <Logo variant="mark" size="sm" href={logoHref} style={{ padding: '0 8px' }} />
        <span className="uis-navsep" />
        {I.map((it, i) => <RailItem key={i} it={it} tip={tip} />)}
        {search ? (
          <>
            <span className="uis-navsep" />
            <button type="button" className="uis-appdock__search"><Icon name="search" /><span className="uis-appdock__label">{typeof search === 'string' ? search : 'Search'}</span><span className="uis-kbd">⌘K</span></button>
          </>
        ) : null}
        {user ? (
          accountMenu?.length || onAccount ? (
            <AccountAnchor items={accountMenu} title={accountMenuTitle} onAccount={onAccount} defaultOpen={accountMenuOpen} align="end" className="uis-appdock__account" label="Account">
              <Avatar size="sm" name={user.name} initials={user.initials} src={user.src} />
            </AccountAnchor>
          ) : <Avatar size="sm" name={user.name} initials={user.initials} src={user.src} style={{ margin: '0 4px' }} />
        ) : null}
      </nav>
    </div>
  );
}

/* ---------- AppShell: pick a backend layout by name ---------- */
export interface AppShellProps extends BaseBackProps {
  variant?: BackNav;
  workspace?: Workspace | null;
  search?: boolean | string;
  actions?: NavAction[];
  footerItems?: NavLink[];
  tip?: string;
  /** Extra content for the slim header used by the dock layout. */
  header?: React.ReactNode;
  /** Sidebar layout: collapsed state and toggle (see AppSidebar). */
  collapsed?: boolean;
  onCollapse?: () => void;
  children?: React.ReactNode;
}
export function AppShell({ variant, children, header, ...p }: AppShellProps) {
  const { tokens } = useUIS();
  const v = pick(variant, tokens.config.nav.back);
  const main = <main className="uis-app__main">{children}</main>;
  const cls = cx('uis-app', `uis-app--${v}`, p.className);
  /* Phones: sidebar and rail shells swap to the dock below 768px (CSS shows one or the other). */
  const phoneDock = <AppDock sections={p.sections} user={p.user} search={p.search} tip={p.tip} logoHref={p.logoHref} accountMenu={p.accountMenu} accountMenuTitle={p.accountMenuTitle} onAccount={p.onAccount} accountMenuOpen={p.accountMenuOpen} className="uis-app__phonedock" />;
  if (v === 'rail') return <div className={cls} style={p.style}><AppRail {...p} className={undefined} style={undefined} />{main}{phoneDock}</div>;
  if (v === 'topbar') return <div className={cls} style={p.style}><AppTopbar {...p} className={undefined} style={undefined} />{main}</div>;
  if (v === 'dock') {
    return (
      <div className={cls} style={p.style}>
        <header className="uis-apphead">
          <Logo variant="lockup" size="sm" href={p.logoHref ?? '/'} />
          {header}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {arr(p.actions).map((a, i) => <IconButton key={i} icon={a.icon} label={a.label} dot={a.dot} count={a.count} />)}
          </div>
        </header>
        {main}
        <AppDock sections={p.sections} user={p.user} search={p.search} tip={p.tip} logoHref={p.logoHref} accountMenu={p.accountMenu} accountMenuTitle={p.accountMenuTitle} onAccount={p.onAccount} accountMenuOpen={p.accountMenuOpen} />
      </div>
    );
  }
  return <div className={cls} style={p.style}><AppSidebar {...p} className={undefined} style={undefined} />{main}{phoneDock}</div>;
}

/* ---------- PageHeader ---------- */
/** A breadcrumb: plain text, or a link when it has href. */
export type Crumb = string | { label: string; href?: string };
export interface PageHeaderProps {
  title: string;
  description?: string;
  /** Breadcrumbs, top level first. Items with href link; the last one is the current page (text, aria-current="page"). */
  crumbs?: Crumb[];
  actions?: React.ReactNode;
  /** Children render in the actions slot (handy from visual tools). */
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export function PageHeader({ title, description, crumbs, actions, children, className, style }: PageHeaderProps) {
  const act = actions ?? children;
  return (
    <div className={cx('uis-pagehead', className)} style={style}>
      <div>
        {crumbs && crumbs.length ? (
          <nav className="uis-crumbs" aria-label="Breadcrumb">
            {crumbs.map((c, i) => {
              const { label, href } = typeof c === 'string' ? { label: c, href: undefined } : c;
              const last = i === crumbs.length - 1;
              return (
                <React.Fragment key={i}>
                  {i > 0 ? <Icon name="chevron-right" directional /> : null}
                  {last ? <span aria-current="page">{label}</span> : href ? <a href={href}>{label}</a> : <span>{label}</span>}
                </React.Fragment>
              );
            })}
          </nav>
        ) : null}
        <h1 className="uis-pagehead__title uis-h1">{title}</h1>
        {description ? <p className="uis-pagehead__desc uis-body-s">{description}</p> : null}
      </div>
      {act ? <div className="uis-pagehead__actions">{act}</div> : null}
    </div>
  );
}
