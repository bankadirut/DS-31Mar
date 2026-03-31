import { Button as AriaButton } from 'react-aria-components';

const variantClasses = {
  primary: [
    'bg-brand-primary text-text-inverse border border-transparent',
    'shadow-brand-sm',
    'data-[hovered]:bg-brand-primary-hover data-[hovered]:shadow-brand-md',
    'data-[pressed]:bg-red-800 data-[pressed]:scale-[0.98]',
    'data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2 data-[focus-visible]:outline-brand-primary',
    'data-[disabled]:bg-neutral-300 data-[disabled]:text-neutral-400 data-[disabled]:shadow-none data-[disabled]:cursor-not-allowed',
  ].join(' '),

  secondary: [
    'bg-bg-muted text-text-default border border-border-default',
    'data-[hovered]:bg-bg-subtle data-[hovered]:border-border-strong',
    'data-[pressed]:bg-neutral-200 data-[pressed]:scale-[0.98]',
    'data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2 data-[focus-visible]:outline-brand-primary',
    'data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed',
  ].join(' '),

  outline: [
    'bg-transparent text-brand-primary border border-border-brand',
    'data-[hovered]:bg-brand-primary-light',
    'data-[pressed]:bg-red-100 data-[pressed]:scale-[0.98]',
    'data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2 data-[focus-visible]:outline-brand-primary',
    'data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed',
  ].join(' '),

  ghost: [
    'bg-transparent text-brand-primary border border-transparent',
    'data-[hovered]:bg-brand-primary-light',
    'data-[pressed]:bg-red-100 data-[pressed]:scale-[0.98]',
    'data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2 data-[focus-visible]:outline-brand-primary',
    'data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed',
  ].join(' '),

  destructive: [
    'bg-state-error text-text-inverse border border-transparent',
    'data-[hovered]:bg-error-700',
    'data-[pressed]:bg-red-800 data-[pressed]:scale-[0.98]',
    'data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2 data-[focus-visible]:outline-state-error',
    'data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed',
  ].join(' '),
};

const sizeClasses = {
  sm: 'h-8  px-3  text-sm  gap-1.5 rounded-md',
  md: 'h-10 px-4  text-base gap-2   rounded-lg',
  lg: 'h-12 px-6  text-lg  gap-2.5 rounded-xl',
};

export function Button({
  variant = 'primary',
  size = 'md',
  isDisabled = false,
  isLoading = false,
  leftIcon,
  rightIcon,
  children,
  className = '',
  ...props
}) {
  return (
    <AriaButton
      {...props}
      isDisabled={isDisabled || isLoading}
      className={[
        'inline-flex items-center justify-center',
        'font-sans font-medium select-none cursor-pointer',
        'transition-all duration-150 ease-in-out outline-none',
        sizeClasses[size],
        variantClasses[variant],
        className,
      ].join(' ')}
    >
      {isLoading && <Spinner size={size} />}
      {!isLoading && leftIcon && <span aria-hidden="true">{leftIcon}</span>}
      <span>{children}</span>
      {!isLoading && rightIcon && <span aria-hidden="true">{rightIcon}</span>}
    </AriaButton>
  );
}

function Spinner({ size }) {
  const sz = { sm: 'size-3', md: 'size-4', lg: 'size-5' }[size];
  return (
    <svg className={`${sz} animate-spin`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}
