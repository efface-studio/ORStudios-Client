import { type ComponentProps, type ReactNode } from 'react';
import { Link } from '@/i18n/routing';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base';

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-bg-base hover:bg-accent-soft',
  secondary:
    'border border-line bg-bg-surface text-fg hover:border-fg-muted hover:bg-bg-elevated',
  ghost: 'text-fg hover:text-accent',
};

const sizes: Record<Size, string> = {
  md: 'h-10 px-5 text-sm',
  lg: 'h-12 px-7 text-base',
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
};

type LinkProps = CommonProps & {
  href: ComponentProps<typeof Link>['href'];
  external?: boolean;
};

type ButtonProps = CommonProps &
  Omit<ComponentProps<'button'>, keyof CommonProps>;

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  href,
  external,
  className = '',
  children,
}: LinkProps) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  if (external) {
    return (
      <a
        href={href as string}
        target="_blank"
        rel="noreferrer noopener"
        className={cls}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
