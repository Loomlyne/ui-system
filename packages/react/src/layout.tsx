import * as React from 'react';
import { cx } from './context';
import { Button, Dialog, IconButton, Tabs, type TabItem, type TabsProps } from './primitives';

/* ---------- FormRow: fields and buttons on one line ----------
   Every control lines up on its control box: label lines, floating labels and hints sit in their own grid rows.
   Fields share the space (1fr each), buttons take their own width. Under 480px of row width it stacks. */
export interface FormRowProps {
  /** Grid columns, e.g. "2fr 1fr auto". Default: 1fr per field, auto per Button. */
  columns?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}
export function FormRow({ columns, className, style, children }: FormRowProps) {
  const cols = columns ?? React.Children.toArray(children)
    .filter(React.isValidElement)
    .map((c) => (c.type === Button || c.type === IconButton ? 'auto' : 'minmax(0, 1fr)'))
    .join(' ');
  return (
    <div className={cx('uis-formrow', className)} style={style}>
      <div className="uis-formrow__grid" style={cols ? ({ '--uis-formrow-cols': cols } as React.CSSProperties) : undefined}>{children}</div>
    </div>
  );
}

/* ---------- Page: the content column inside AppShell's main area ----------
   The main area owns the side gutter; Page sets how wide the content runs and where it sits. */
export interface PageProps {
  /** 'content' (default): --uis-content-max (960px), for settings and list pages. 'wide': --uis-content-wide (1280px). 'full': no limit. */
  width?: 'content' | 'wide' | 'full';
  /** 'start' (default) keeps the column against the start edge; 'center' centres it. */
  align?: 'start' | 'center';
  as?: 'div' | 'section' | 'article';
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}
export function Page({ width = 'content', align = 'start', as: Tag = 'div', className, style, children }: PageProps) {
  return (
    <Tag className={cx('uis-content', width !== 'content' && `uis-content--${width}`, align === 'center' && 'uis-content--center', className)} style={style}>
      {children}
    </Tag>
  );
}

/* ---------- List toolbar: Tabs at the start, the add action at the end ----------
   The "+" opens a Dialog on tablet and desktop and a bottom sheet on phones (Dialog phone="sheet").
   Children are the dialog body; with no children the "+" only calls onAdd. */
export interface ListToolbarProps {
  tabs: TabsProps['items'];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  tabsVariant?: TabsProps['variant'];
  /** Accessible name and tooltip of the "+" button, e.g. "Add member". */
  addLabel?: string;
  onAdd?: () => void;
  /** Dialog title; defaults to addLabel. */
  dialogTitle?: string;
  dialogDescription?: string;
  dialogActions?: React.ReactNode;
  /** Controlled dialog state; leave out to let the toolbar open and close it. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}
export function ListToolbar({ tabs, value, defaultValue, onChange, tabsVariant = 'segmented', addLabel = 'Add', onAdd, dialogTitle, dialogDescription, dialogActions, open, onOpenChange, className, style, children }: ListToolbarProps) {
  const [inner, setInner] = React.useState(false);
  const isOpen = open ?? inner;
  const setOpen = (v: boolean) => { if (open === undefined) setInner(v); onOpenChange?.(v); };
  const hasDialog = children !== undefined && children !== null;
  return (
    <div className={cx('uis-listbar', className)} style={style}>
      <Tabs items={tabs as Array<TabItem | string>} value={value} defaultValue={defaultValue} onChange={onChange} variant={tabsVariant} />
      <Button className="uis-listbar__add" icon="plus" iconOnly label={addLabel} onClick={() => { onAdd?.(); if (hasDialog) setOpen(true); }} />
      {hasDialog ? (
        <Dialog open={isOpen} phone="sheet" title={dialogTitle ?? addLabel} description={dialogDescription} actions={dialogActions} onClose={() => setOpen(false)}>
          {children}
        </Dialog>
      ) : null}
    </div>
  );
}
