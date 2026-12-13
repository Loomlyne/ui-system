import * as React from 'react';
import { cx, useUIS } from './context';
import { Icon, type IconName } from './Icon';
import { menuKeys, useOverlayFocus } from './overlay';

type Anchorish = { href?: string; onClick?: React.MouseEventHandler; target?: string };

/* ---------- Button ---------- */
export interface ButtonProps extends Anchorish {
  variant?: 'primary' | 'accent' | 'secondary' | 'outline' | 'ghost' | 'soft' | 'danger' | 'light' | 'glass';
  /** Colour tone for the quiet variants (outline, ghost): 'danger' for destructive actions that should not shout. */
  tone?: 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: IconName | string;
  iconRight?: IconName | string;
  iconOnly?: boolean;
  block?: boolean;
  disabled?: boolean;
  /** Pending: keeps the label, shows a spinner, sets aria-busy and disables the button. */
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
  /** Id of the form this button submits, when it sits outside that form (a Dialog footer). */
  form?: string;
  /** Sent with the form as name=value when this button submits it. */
  name?: string;
  value?: string;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function Spinner({ size, label, className, style }: { size?: number; label?: string; className?: string; style?: React.CSSProperties }) {
  return <Icon name="loading" size={size} label={label} className={cx('uis-spinner', className)} style={style} />;
}

export function Button({ variant = 'primary', tone, size = 'md', icon, iconRight, iconOnly, block, disabled, loading, type = 'button', form, name, value, label, href, onClick, target, className, style, children }: ButtonProps) {
  const cls = cx('uis-btn', `uis-btn--${variant}`, tone && `uis-btn--tone-${tone}`, size !== 'md' && `uis-btn--${size}`, iconOnly && 'uis-btn--icon', block && 'uis-btn--block', loading && 'uis-btn--loading', className);
  const off = disabled || loading;
  const content = (
    <>
      {loading ? <Spinner /> : icon ? <Icon name={icon} /> : null}
      {iconOnly ? null : children}
      {iconRight && !iconOnly ? <Icon name={iconRight} /> : null}
    </>
  );
  const aria = iconOnly ? label ?? (typeof children === 'string' ? children : undefined) : undefined;
  if (href) return <a className={cls} href={off ? undefined : href} onClick={off ? undefined : onClick} target={target} style={style} aria-label={aria} aria-disabled={off || undefined} aria-busy={loading || undefined} role={off ? 'link' : undefined}>{content}</a>;
  return <button className={cls} type={type} form={form} name={name} value={value} onClick={onClick} disabled={off} style={style} aria-label={aria} aria-busy={loading || undefined}>{content}</button>;
}

export interface IconButtonProps extends Anchorish {
  icon: IconName | string;
  label: string;
  count?: number | string;
  dot?: boolean;
  /** For a button that shows or hides a region (a sidebar): sets aria-expanded. */
  expanded?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function IconButton({ icon, label, count, dot, expanded, href, onClick, className, style }: IconButtonProps) {
  const inner = (
    <>
      <Icon name={icon} />
      {count !== undefined && count !== null && count !== '' && count !== 0 ? <span className="uis-count">{count}</span> : null}
      {dot ? <span className="uis-dot" /> : null}
    </>
  );
  if (href) return <a className={cx('uis-iconbtn', className)} href={href} onClick={onClick} aria-label={label} title={label} style={style}>{inner}</a>;
  return <button type="button" className={cx('uis-iconbtn', className)} onClick={onClick} aria-label={label} aria-expanded={expanded} title={label} style={style}>{inner}</button>;
}

/* ---------- Badge ---------- */
export type Tone = 'neutral' | 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'info';
export interface BadgeProps { tone?: Tone; solid?: boolean; outline?: boolean; dot?: boolean; className?: string; style?: React.CSSProperties; children?: React.ReactNode }
export function Badge({ tone = 'neutral', solid, outline, dot, className, style, children }: BadgeProps) {
  return (
    <span className={cx('uis-badge', tone !== 'neutral' && `uis-badge--${tone}`, solid && 'uis-badge--solid', outline && 'uis-badge--outline', className)} style={style}>
      {dot ? <span className="uis-badge__dot" /> : null}
      {children}
    </span>
  );
}

/* ---------- Fields ---------- */
// React.useId: stable across server and client render, so label/aria ids hydrate.
const useFieldId = (id?: string) => {
  const auto = React.useId();
  return id ?? `uis-f${auto.replace(/:/g, '')}`;
};

export type LabelPlacement = 'float' | 'above';
/** The label placement for a field: its own prop, else the theme's fields.label (float by default). */
const useLabelPlacement = (own?: LabelPlacement): LabelPlacement => {
  const { tokens } = useUIS();
  return own ?? tokens.config.fields?.label ?? 'float';
};
/** The notched outline for a floating label: two hidden fieldsets after the control (the edge and the focus ring) whose
 *  legends carry a copy of the label, so the border stops 4px before the label and starts 4px after it. The gap is real,
 *  so the surface behind (page, any Card, Popover, Dialog, light or dark) shows through. Put it inside a
 *  `.uis-control.uis-control--float.uis-control--notch` wrapper, after the control; custom controls (a combobox,
 *  a date picker) use it with `.uis-input` on their trigger. */
export function FieldNotch({ label }: { label: React.ReactNode }) {
  return (
    <>
      <fieldset className="uis-notch" aria-hidden="true"><legend><span>{label}</span></legend></fieldset>
      <fieldset className="uis-notch uis-notch--ring" aria-hidden="true"><legend><span>{label}</span></legend></fieldset>
    </>
  );
}
/** The floating label: sits inside the field as its hint and rises into the notch in the top border (start side) once the field is focused or filled. */
const FloatLabel = ({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) => (
  <>
    <FieldNotch label={children} />
    <label className="uis-flabel" htmlFor={htmlFor}><span>{children}</span></label>
  </>
);

export interface FieldProps { label?: string; hint?: string; error?: string; id?: string; className?: string; style?: React.CSSProperties; children?: React.ReactNode; /** Keep an empty one-line hint slot when there is no hint or error (a stacked form where a later error must not move what is below). Off by default: hint space only exists when there is a hint or error. */ reserveHint?: boolean }
export function Field({ label, hint, error, id, className, style, children, reserveHint }: FieldProps) {
  return (
    <div className={cx('uis-field', className)} style={style}>
      {label ? <label className="uis-label" htmlFor={id}>{label}</label> : null}
      {children}
      {/* Hint or error space exists only when there is one (or when reserveHint asks for an empty line, --uis-hint-reserve high).
          Side by side, FormRow lines fields up on their control box, so a hint under one never moves the others. */}
      {error ? <span className="uis-hint uis-hint--error">{error}</span> : hint ? <span className="uis-hint">{hint}</span> : reserveHint ? <span className="uis-hint" aria-hidden /> : null}
    </div>
  );
}

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  hint?: string;
  error?: string;
  icon?: IconName | string;
  kbd?: string;
  size?: 'sm' | 'md';
  /** 'search' reads --uis-r-search, --uis-search-bg and --uis-search-border (a grey pill in atelier). */
  variant?: 'default' | 'search';
  /** 'float' (theme default): the label is the hint inside the field and rises into a notch in the top border when typing. 'above': a label line over the field. */
  labelPlacement?: LabelPlacement;
  /** Keep an empty hint line under the field when it has no hint or error. Default off. */
  reserveHint?: boolean;
}
export function Input({ label, hint, error, icon, kbd, size = 'md', variant = 'default', labelPlacement, reserveHint, id, type, className, style, placeholder, ...rest }: InputProps) {
  const fid = useFieldId(id);
  const placement = useLabelPlacement(labelPlacement);
  const float = !!label && placement === 'float';
  // Password fields always get a show/hide eye on the physical right, in RTL too.
  const isPassword = type === 'password';
  const [shown, setShown] = React.useState(false);
  const control = (
    <div className={cx('uis-control', icon && 'uis-control--icon', kbd && 'uis-control--kbd', isPassword && 'uis-control--reveal', float && 'uis-control--float uis-control--notch', float && size === 'sm' && 'uis-control--float-sm')}>
      {icon ? <Icon name={icon} /> : null}
      {/* A floating label needs a placeholder (a space if none) so :placeholder-shown tells empty from filled. */}
      <input id={fid} type={isPassword && shown ? 'text' : type} className={cx('uis-input', size === 'sm' && 'uis-input--sm', variant === 'search' && 'uis-input--search', error && 'uis-input--invalid')} aria-invalid={error ? true : undefined} placeholder={float ? placeholder || ' ' : placeholder} {...rest} />
      {float ? <FloatLabel htmlFor={fid}>{label}</FloatLabel> : null}
      {kbd ? <span className="uis-kbd">{kbd}</span> : null}
      {isPassword ? (
        <button type="button" className="uis-reveal" aria-label={shown ? 'Hide password' : 'Show password'} aria-pressed={shown} aria-controls={fid} disabled={rest.disabled} onClick={() => setShown((v) => !v)}>
          <Icon name={shown ? 'eye-off' : 'eye'} />
        </button>
      ) : null}
    </div>
  );
  if (!label && !hint && !error && !reserveHint) return <div className={className} style={style}>{control}</div>;
  return <Field label={float ? undefined : label} reserveHint={reserveHint} hint={hint} error={error} id={fid} className={className} style={style}>{control}</Field>;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> { label?: string; hint?: string; options: Array<string | { label: string; value: string }>; labelPlacement?: LabelPlacement; /** Keep an empty hint line when there is no hint. Default off. */ reserveHint?: boolean }
export function Select({ label, hint, options, labelPlacement, reserveHint, id, className, style, ...rest }: SelectProps) {
  const fid = useFieldId(id);
  // A select always shows a value, so its floating label always sits on the border.
  const placement = useLabelPlacement(labelPlacement);
  const float = !!label && placement === 'float';
  return (
    <Field label={float ? undefined : label} reserveHint={reserveHint} hint={hint} id={fid} className={className} style={style}>
      <div className={cx('uis-control', float && 'uis-control--float uis-control--notch uis-control--filled')}>
        <select id={fid} className="uis-select" {...rest}>
          {options.map((o) => {
            const opt = typeof o === 'string' ? { label: o, value: o } : o;
            return <option key={opt.value} value={opt.value}>{opt.label}</option>;
          })}
        </select>
        <Icon name="chevron-down" />
        {float ? <FloatLabel htmlFor={fid}>{label}</FloatLabel> : null}
      </div>
    </Field>
  );
}

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> { label?: string; hint?: string; labelPlacement?: LabelPlacement; /** Keep an empty hint line when there is no hint. Default off. */ reserveHint?: boolean }
export function Textarea({ label, hint, labelPlacement, reserveHint, id, className, style, placeholder, ...rest }: TextareaProps) {
  const fid = useFieldId(id);
  const placement = useLabelPlacement(labelPlacement);
  const float = !!label && placement === 'float';
  return (
    <Field label={float ? undefined : label} reserveHint={reserveHint} hint={hint} id={fid} className={className} style={style}>
      {float ? (
        <div className="uis-control uis-control--float uis-control--notch uis-control--area">
          <textarea id={fid} className="uis-textarea" placeholder={placeholder || ' '} {...rest} />
          <FloatLabel htmlFor={fid}>{label}</FloatLabel>
        </div>
      ) : <textarea id={fid} className="uis-textarea" placeholder={placeholder} {...rest} />}
    </Field>
  );
}

export interface ToggleProps { label?: string; checked?: boolean; defaultChecked?: boolean; onChange?: (checked: boolean) => void; className?: string; style?: React.CSSProperties }
export function Switch({ label, checked, defaultChecked, onChange, className, style }: ToggleProps) {
  return (
    <label className={cx('uis-switch', className)} style={style}>
      <input type="checkbox" role="switch" checked={checked} defaultChecked={defaultChecked} onChange={(e) => onChange?.(e.target.checked)} />
      <span className="uis-switch__track"><span className="uis-switch__thumb" /></span>
      {label ? <span>{label}</span> : null}
    </label>
  );
}
export function Checkbox({ label, checked, defaultChecked, onChange, className, style }: ToggleProps) {
  return (
    <label className={cx('uis-check', className)} style={style}>
      <input type="checkbox" checked={checked} defaultChecked={defaultChecked} onChange={(e) => onChange?.(e.target.checked)} />
      <span className="uis-check__box"><Icon name="check" strokeWidth={2.5} /></span>
      {label ? <span>{label}</span> : null}
    </label>
  );
}

/* ---------- Surfaces ---------- */
export interface CardProps { variant?: 'default' | 'flat' | 'raised' | 'sunken'; interactive?: boolean; flush?: boolean; as?: 'div' | 'article' | 'section' | 'a'; href?: string; className?: string; style?: React.CSSProperties; children?: React.ReactNode }
export function Card({ variant = 'default', interactive, flush, as = 'div', href, className, style, children }: CardProps) {
  const Tag = (href ? 'a' : as) as 'div';
  return (
    <Tag {...(href ? { href } : {})} className={cx('uis-card', variant !== 'default' && `uis-card--${variant}`, interactive && 'uis-card--interactive', flush && 'uis-card--flush', className)} style={{ ...(href ? { textDecoration: 'none', color: 'inherit', display: 'block' } : null), ...style }}>
      {children}
    </Tag>
  );
}

export function Media({ src, alt = '', ratio, className, style, children }: { src?: string; alt?: string; ratio?: string; className?: string; style?: React.CSSProperties; children?: React.ReactNode }) {
  return (
    <div className={cx('uis-media', className)} style={{ aspectRatio: ratio, ...style }}>
      {src ? <img src={src} alt={alt} /> : children}
    </div>
  );
}

export function Divider({ vertical, className, style }: { vertical?: boolean; className?: string; style?: React.CSSProperties }) {
  return <hr className={cx('uis-divider', vertical && 'uis-divider--v', className)} style={style} />;
}

export function Kbd({ children, className, style }: { children?: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return <kbd className={cx('uis-kbd', className)} style={style}>{children}</kbd>;
}

/* ---------- Tabs ---------- */
export interface TabItem { label: string; value?: string; icon?: IconName | string; href?: string }
export interface TabsProps {
  items: Array<TabItem | string>;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  variant?: 'segmented' | 'pill' | 'underline' | 'plain';
  /** Accessible name. Used for the <nav> when items are links. */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}
export function Tabs({ items, value, defaultValue, onChange, variant = 'segmented', label, className, style }: TabsProps) {
  const list = items.map((i) => (typeof i === 'string' ? { label: i, value: i } : { ...i, value: i.value ?? i.label }));
  const [inner, setInner] = React.useState(defaultValue ?? list[0]?.value);
  const current = value ?? inner;
  const cls = cx('uis-tabs', variant !== 'plain' && `uis-tabs--${variant}`, className);
  /* Items with href are page links (?tab=, routes): a <nav> of real <a>, the current one aria-current="page", in DOM order. */
  if (list.some((t) => t.href)) {
    return (
      <nav aria-label={label} className={cls} style={style}>
        {list.map((t) => {
          const on = t.value === current;
          const body = <>{t.icon ? <Icon name={t.icon} size={16} /> : null}{t.label}</>;
          if (t.href) return <a key={t.value} className="uis-tab" href={t.href} aria-current={on ? 'page' : undefined} onClick={() => { setInner(t.value); onChange?.(t.value!); }}>{body}</a>;
          return <button key={t.value} type="button" className="uis-tab" aria-pressed={on} onClick={() => { setInner(t.value); onChange?.(t.value!); }}>{body}</button>;
        })}
      </nav>
    );
  }
  return (
    <div role="tablist" aria-label={label} className={cls} style={style}>
      {list.map((t) => (
        <button key={t.value} type="button" role="tab" className="uis-tab" aria-selected={t.value === current}
          onClick={() => { setInner(t.value); onChange?.(t.value!); }}>
          {t.icon ? <Icon name={t.icon} size={16} /> : null}{t.label}
        </button>
      ))}
    </div>
  );
}

/* ---------- Avatar (DiceBear) lives in Avatar.tsx ---------- */
export { Avatar, AvatarGroup, avatarSvg, AVATAR_STYLES, type AvatarProps } from './Avatar';

/* ---------- Feedback ---------- */
export function Tooltip({ children, className, style }: { children?: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return <span role="tooltip" className={cx('uis-tooltip', className)} style={style}>{children}</span>;
}

export function Toast({ title, children, icon = 'check-circle', action, className, style }: { title?: string; children?: React.ReactNode; icon?: IconName | string; action?: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div role="status" className={cx('uis-toast', className)} style={style}>
      <Icon name={icon} className="uis-toast__icon" />
      <div style={{ flex: 1 }}>{title ? <strong>{title}</strong> : null}{children}</div>
      {action}
    </div>
  );
}

export function Alert({ tone = 'info', title, children, icon, className, style }: { tone?: 'info' | 'success' | 'warning' | 'danger'; title?: string; children?: React.ReactNode; icon?: IconName | string; className?: string; style?: React.CSSProperties }) {
  const ic = icon ?? { info: 'info', success: 'check-circle', warning: 'warning', danger: 'x-circle' }[tone];
  return (
    <div role={tone === 'danger' ? 'alert' : 'status'} className={cx('uis-alert', tone !== 'info' && `uis-alert--${tone}`, className)} style={style}>
      <Icon name={ic} size={18} style={{ marginTop: 2 }} />
      <div>{title ? <strong style={{ display: 'block', fontWeight: 600 }}>{title}</strong> : null}{children}</div>
    </div>
  );
}

export function Progress({ value = 0, className, style }: { value?: number; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={cx('uis-progress', className)} style={style} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <span style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

/* ---------- Data ---------- */
export interface StatProps { label: string; value: React.ReactNode; delta?: string; trend?: 'up' | 'down'; icon?: IconName | string; className?: string; style?: React.CSSProperties }
export function Stat({ label, value, delta, trend = 'up', icon, className, style }: StatProps) {
  return (
    <div className={cx('uis-stat', className)} style={style}>
      <span className="uis-stat__label">{icon ? <Icon name={icon} size={16} /> : null}{label}</span>
      <span className="uis-stat__value">{value}</span>
      {delta ? <span className={cx('uis-stat__delta', `uis-stat__delta--${trend}`)}><Icon name={trend === 'up' ? 'trend' : 'chevron-down'} size={14} strokeWidth={2} />{delta}</span> : null}
    </div>
  );
}

/** align 'left' / 'right' is logical (start / end), so a right-aligned number column stays at the end in right-to-left. */
export interface TableColumn { key: string; label: string; align?: 'left' | 'right' | 'center' | 'start' | 'end'; width?: string | number }
const cellAlign = (a?: TableColumn['align']) => (a === 'left' ? 'start' : a === 'right' ? 'end' : a);
/** A cell is any node, or data: { tone, label } renders a status Badge, { strong } bold text. */
export type TableCell = React.ReactNode | { tone: Tone; label: string } | { strong: string };
export interface TableProps { columns: TableColumn[]; rows: Array<Record<string, TableCell>>; className?: string; style?: React.CSSProperties }
const renderCell = (v: TableCell): React.ReactNode => {
  if (v && typeof v === 'object' && !React.isValidElement(v) && !Array.isArray(v)) {
    const o = v as Record<string, unknown>;
    if ('tone' in o) return <Badge tone={o.tone as Tone} dot>{String(o.label ?? '')}</Badge>;
    if ('strong' in o) return <strong>{String(o.strong)}</strong>;
  }
  return v as React.ReactNode;
};
export function Table({ columns, rows, className, style }: TableProps) {
  return (
    <div className={cx('uis-table-wrap', className)} style={style}>
      <table className="uis-table">
        <thead><tr>{columns.map((c) => <th key={c.key} style={{ textAlign: cellAlign(c.align), width: c.width }}>{c.label}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{columns.map((c) => <td key={c.key} style={{ textAlign: cellAlign(c.align) }}>{renderCell(r[c.key])}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- Overlays ---------- */
export interface PopoverProps {
  title?: string;
  /** Hide with false. Default true. */
  open?: boolean;
  /** Called on Escape and when focus or a click leaves the popover. Focus goes back to the trigger on Escape. Tab is never trapped: it moves on and the popover closes. */
  onClose?: () => void;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}
export function Popover({ title, open = true, onClose, className, style, children }: PopoverProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const close = React.useRef(onClose);
  close.current = onClose;
  React.useEffect(() => {
    if (!open || !onClose || typeof document === 'undefined') return;
    const prev = document.activeElement as HTMLElement | null;
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      close.current?.();
      if (prev && prev.isConnected) prev.focus({ preventScroll: true });
    };
    const down = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node) && !(prev && prev.contains(e.target as Node))) close.current?.();
    };
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', down);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', down); };
  }, [open, !onClose]);
  if (!open) return null;
  const leave = onClose ? (e: React.FocusEvent<HTMLDivElement>) => {
    const to = e.relatedTarget as Node | null;
    if (to && !e.currentTarget.contains(to)) onClose();
  } : undefined;
  return (
    <div ref={ref} className={cx('uis-float', 'uis-popover', className)} style={style} onBlur={leave}>
      {title ? <p className="uis-popover__title">{title}</p> : null}
      {children}
    </div>
  );
}

export interface MenuItem {
  label?: string;
  icon?: IconName | string;
  href?: string;
  kbd?: string;
  onClick?: () => void;
  /** 'danger' for destructive items (sign out, delete). Text uses --uis-danger-text. */
  tone?: 'danger';
  disabled?: boolean;
  /** A divider line instead of an item: { separator: true }. */
  separator?: boolean;
}
export interface MenuProps {
  items: MenuItem[];
  /** Accessible name of the menu. */
  label?: string;
  /** Visible heading above the items (who is signed in, a workspace). Also names the menu. */
  title?: React.ReactNode;
  /** Move focus to the first item on mount (menus opened from a button). Default false. */
  autoFocus?: boolean;
  /** Called on Escape, and after an item is chosen. */
  onClose?: () => void;
  className?: string;
  style?: React.CSSProperties;
}
export function Menu({ items, label, title, autoFocus, onClose, className, style }: MenuProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const tid = React.useId();
  const titled = title !== undefined && title !== null && title !== '';
  useOverlayFocus(ref, !!(autoFocus || onClose), { onEscape: onClose, initial: autoFocus ? 'first' : 'none' });
  /* Roving focus: one item is in the Tab order, arrows move between the rest. */
  const firstIdx = items.findIndex((it) => !it.separator && !it.disabled);
  return (
    <div ref={ref} role="menu" aria-label={titled ? undefined : label} aria-labelledby={titled ? tid : undefined} className={cx('uis-menu', className)} style={style} onKeyDown={menuKeys}>
      {titled ? <div id={tid} role="presentation" className="uis-menu__title">{title}</div> : null}
      {items.map((it, i) => {
        if (it.separator) return <div key={i} role="separator" className="uis-menu__sep" />;
        const cls = cx('uis-menu__item', it.tone === 'danger' && 'uis-menu__item--danger');
        const inner = <>{it.icon ? <Icon name={it.icon} /> : null}{it.label}{it.kbd ? <span className="uis-kbd">{it.kbd}</span> : null}</>;
        const choose = () => { it.onClick?.(); onClose?.(); };
        if (it.href && !it.disabled) return <a key={i} role="menuitem" tabIndex={i === firstIdx ? 0 : -1} className={cls} href={it.href} onClick={it.onClick || onClose ? choose : undefined}>{inner}</a>;
        return <button key={i} type="button" role="menuitem" tabIndex={i === firstIdx ? 0 : -1} className={cls} aria-disabled={it.disabled || undefined} onClick={it.disabled ? undefined : choose}>{inner}</button>;
      })}
    </div>
  );
}

export function Chips({ items, className, style }: { items: Array<{ label: string; href?: string; onClick?: () => void }>; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={cx('uis-chips', className)} style={style}>
      {items.map((c, i) => <a key={i} className="uis-chip" href={c.href ?? '#'} onClick={c.onClick ? (e) => { e.preventDefault(); c.onClick!(); } : undefined}>{c.label}</a>)}
    </div>
  );
}

export function Scrim({ onClick }: { onClick?: () => void }) {
  return <div className="uis-scrim" onClick={onClick} aria-hidden />;
}

export interface DrawerProps { title?: string; open?: boolean; /** 'end' (default) or 'start': the side it opens from, mirrored in right-to-left. 'right' and 'left' are the older names for end and start. */
  side?: 'end' | 'start' | 'right' | 'left'; floating?: boolean; footer?: React.ReactNode; onClose?: () => void; scrim?: boolean; className?: string; style?: React.CSSProperties; children?: React.ReactNode }
export function Drawer({ title, open = true, side = 'end', floating, footer, onClose, scrim = true, className, style, children }: DrawerProps) {
  const ref = React.useRef<HTMLElement>(null);
  useOverlayFocus(ref, open, { trap: true, onEscape: onClose, initial: 'panel' });
  if (!open) return null;
  return (
    <>
      {scrim ? <Scrim onClick={onClose} /> : null}
      <aside ref={ref} tabIndex={-1} role="dialog" aria-label={title} className={cx('uis-drawer', side === 'left' ? 'uis-drawer--left' : side === 'start' && 'uis-drawer--start', floating && 'uis-drawer--floating', className)} style={style}>
        <div className="uis-drawer__head">
          <h2 className="uis-drawer__title">{title}</h2>
          <IconButton icon="x" label="Close" onClick={onClose} />
        </div>
        <div className="uis-drawer__body">{children}</div>
        {footer ? <div className="uis-drawer__foot">{footer}</div> : null}
      </aside>
    </>
  );
}

export interface DialogProps { title?: string; description?: string; open?: boolean; actions?: React.ReactNode; onClose?: () => void; /** On phones (under 768px): 'dialog' (default) stays centred, 'sheet' rises from the bottom as a sheet. */ phone?: 'dialog' | 'sheet'; className?: string; style?: React.CSSProperties; children?: React.ReactNode }
export function Dialog({ title, description, open = true, actions, onClose, phone = 'dialog', className, style, children }: DialogProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  /* Focus moves to the dialog, Tab stays inside, Escape closes, focus returns to the trigger. */
  useOverlayFocus(ref, open, { trap: true, onEscape: onClose, initial: 'panel' });
  if (!open) return null;
  return (
    <>
      <Scrim onClick={onClose} />
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} className={cx('uis-dialog', phone === 'sheet' && 'uis-dialog--sheet', className)} style={style}>
        {title ? <h2 className="uis-h3">{title}</h2> : null}
        {description ? <p className="uis-body-s uis-muted">{description}</p> : null}
        {children}
        {actions ? <div className="uis-dialog__actions">{actions}</div> : null}
      </div>
    </>
  );
}
