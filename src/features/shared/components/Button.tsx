import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'danger';

const VARIANTS: Record<Variant, string> = {
    primary:
        'bg-plum-700 text-white hover:bg-plum-800 disabled:bg-plum-400 dark:bg-plum-400 dark:text-plum-950 dark:hover:bg-plum-300 dark:disabled:bg-plum-700 dark:disabled:text-plum-200',
    secondary:
        'bg-white text-mist-800 ring-1 ring-inset ring-mist-200 hover:bg-mist-50 hover:ring-mist-300 disabled:opacity-60 dark:bg-mist-900 dark:text-mist-100 dark:ring-mist-700 dark:hover:bg-mist-800',
    danger: 'bg-red-600 text-white hover:bg-red-700 disabled:bg-red-400',
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant;
    loading?: boolean;
    fullWidth?: boolean;
    icon?: ReactNode;
};

export function Button({
    variant = 'primary',
    loading = false,
    fullWidth = false,
    icon,
    disabled,
    className = '',
    type = 'button',
    children,
    ...rest
}: Props) {
    return (
        <button
            type={type}
            disabled={disabled || loading}
            aria-busy={loading || undefined}
            className={`inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-[background-color,box-shadow,transform] duration-150 active:scale-[0.99] disabled:cursor-not-allowed ${VARIANTS[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
            {...rest}
        >
            {loading ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" />
            ) : (
                icon
            )}
            {children}
        </button>
    );
}
