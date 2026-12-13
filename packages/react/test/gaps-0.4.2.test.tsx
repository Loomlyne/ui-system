import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { AppDock, AppShell, AppSidebar, Button, Logo, LogoMark, Menu, PageHeader, Root, Tabs } from '../src/index';

const html = (el: React.ReactElement) => renderToStaticMarkup(el);
const logos = { logoSrc: '/logo.svg', logoSrcDark: '/logo-dark.svg', markSrc: '/mark.svg', markSrcDark: '/mark-dark.svg' };
const user = { name: 'Ada Lovelace' };
const menu = [{ label: 'Settings', href: '/settings' }, { separator: true }, { label: 'Sign out', tone: 'danger' as const }];

describe('G-12 auto mode: logo follows the OS, color-scheme is light dark', () => {
  it('Root vars={false} renders both logo images and color-scheme light dark', () => {
    const out = html(<Root vars={false} loadFonts={false} {...logos}><Logo /><LogoMark /></Root>);
    expect(out).toContain('color-scheme:light dark');
    expect(out).toMatch(/class="uis-logo__img uis-logo__img--light"[^>]*src="\/logo.svg"/);
    expect(out).toMatch(/class="uis-logo__img uis-logo__img--dark"[^>]*src="\/logo-dark.svg"[^>]*aria-hidden="true"/);
    expect(out).toMatch(/uis-logo__img--light"[^>]*src="\/mark.svg"/);
    expect(out).toMatch(/uis-logo__img--dark"[^>]*src="\/mark-dark.svg"/);
  });
  it('a fixed mode keeps one image and its own color-scheme', () => {
    const out = html(<Root mode="dark" loadFonts={false} {...logos}><Logo /></Root>);
    expect(out).toContain('color-scheme:dark');
    expect(out).toContain('src="/logo-dark.svg"');
    expect(out).not.toContain('uis-logo__img--light');
  });
  it('auto mode with no dark artwork renders one image', () => {
    const out = html(<Root vars={false} loadFonts={false} logoSrc="/logo.svg"><Logo /></Root>);
    expect(out.match(/<img/g)?.length).toBe(1);
  });
  it('style.colorScheme still wins', () => {
    expect(html(<Root vars={false} loadFonts={false} style={{ colorScheme: 'dark' }} />)).toContain('color-scheme:dark');
  });
});

describe('G-13 sidebar collapse toggle', () => {
  it('no onCollapse: no toggle', () => {
    expect(html(<AppSidebar search={false} />)).not.toContain('Collapse sidebar');
  });
  it('onCollapse: toggle with aria-expanded, label follows collapsed', () => {
    const open = html(<AppSidebar search={false} onCollapse={() => {}} />);
    expect(open).toMatch(/aria-label="Collapse sidebar" aria-expanded="true"/);
    const shut = html(<AppSidebar search={false} collapsed onCollapse={() => {}} />);
    expect(shut).toMatch(/aria-label="Expand sidebar" aria-expanded="false"/);
    expect(shut).toContain('data-collapsed="true"');
  });
  it('AppShell passes it through', () => {
    expect(html(<AppShell variant="sidebar" search={false} onCollapse={() => {}} />)).toContain('Collapse sidebar');
  });
});

describe('G-14 Tabs with href render links', () => {
  const items = [{ label: 'Listings', href: '?tab=listings' }, { label: 'Reviews', href: '?tab=reviews' }, { label: 'About', href: '?tab=about' }];
  it('renders <a href>, current one aria-current="page", inside a labelled nav', () => {
    const out = html(<Tabs items={items} value="Reviews" label="Profile" />);
    expect(out).toMatch(/^<nav aria-label="Profile" class="uis-tabs uis-tabs--segmented">/);
    expect(out).not.toContain('role="tab');
    expect(out).toContain('<a class="uis-tab" href="?tab=listings">Listings</a>');
    expect(out).toContain('<a class="uis-tab" href="?tab=reviews" aria-current="page">Reviews</a>');
    expect(out.match(/aria-current/g)?.length).toBe(1);
  });
  it('keyboard order unchanged: links in item order, none taken out of the Tab order', () => {
    const out = html(<Tabs items={items} value="About" />);
    const hrefs = [...out.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    expect(hrefs).toEqual(['?tab=listings', '?tab=reviews', '?tab=about']);
    expect(out).not.toContain('tabindex');
  });
  it('without href it stays a tablist of buttons', () => {
    const out = html(<Tabs items={['One', 'Two']} />);
    expect(out).toContain('role="tablist"');
    expect(out).toContain('role="tab" class="uis-tab" aria-selected="true"');
  });
});

describe('G-15 accountMenuTitle', () => {
  it('Menu title names the menu', () => {
    const out = html(<Menu items={menu} title="ada@example.com" label="Account" />);
    const id = out.match(/aria-labelledby="([^"]+)"/)?.[1];
    expect(id).toBeTruthy();
    expect(out).toContain(`id="${id}" role="presentation" class="uis-menu__title">ada@example.com</div>`);
    expect(out).not.toContain('aria-label="Account"');
  });
  it('AppSidebar, AppDock and AppShell show it', () => {
    for (const el of [
      <AppSidebar search={false} user={user} accountMenu={menu} accountMenuOpen accountMenuTitle="ada@example.com" />,
      <AppDock search={false} user={user} accountMenu={menu} accountMenuOpen accountMenuTitle="ada@example.com" />,
      <AppShell variant="dock" search={false} user={user} accountMenu={menu} accountMenuOpen accountMenuTitle="ada@example.com" />,
    ]) expect(html(el)).toContain('class="uis-menu__title">ada@example.com</div>');
  });
});

describe('G-16 Button form, name, value', () => {
  it('passes them to <button>', () => {
    const out = html(<Button type="submit" form="edit-listing" name="intent" value="publish">Publish</Button>);
    for (const a of ['type="submit"', 'form="edit-listing"', 'name="intent"', 'value="publish"']) expect(out).toContain(a);
  });
  it('leaves them off when not given', () => {
    expect(html(<Button>Save</Button>)).not.toMatch(/form=|name=|value=/);
  });
});

describe('G-21 PageHeader crumbs', () => {
  it('links, text and the current page inside a Breadcrumb nav', () => {
    const out = html(<PageHeader title="Edit" crumbs={[{ label: 'Listings', href: '/listings' }, 'Drafts', { label: 'Edit', href: '/listings/1/edit' }]} />);
    expect(out).toContain('<nav class="uis-crumbs" aria-label="Breadcrumb">');
    expect(out).toContain('<a href="/listings">Listings</a>');
    expect(out).toContain('<span>Drafts</span>');
    expect(out).toContain('<span aria-current="page">Edit</span>');
    expect(out).not.toContain('href="#"');
    expect(out).not.toContain('href="/listings/1/edit"');
  });
  it('string crumbs still work, never href="#"', () => {
    const out = html(<PageHeader title="X" crumbs={['Home', 'Orders']} />);
    expect(out).not.toContain('href=');
    expect(out).toContain('<span>Home</span>');
    expect(out).toContain('<span aria-current="page">Orders</span>');
  });
});
