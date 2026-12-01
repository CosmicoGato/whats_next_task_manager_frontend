import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'danger';

const VARIANTS: Record<Variant, string> = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-400 focus-visible:ring-blue-500',
    secondary:
        'bg-white text-gray-800 ring-1 ring-gray-300 hover:bg-gray-50 disabled:opacity-60 focus-visible:ring-gray-400 dark:bg-gray-800 dark:text-gray-100 dark:ring-gray-700 dark:hover:bg-gray-700',
    danger: 'bg-red-600 text-white hover:bg-red-700 disabled:bg-red-400 focus-visible:ring-red-500',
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
            className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold shadow-sm transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:shadow-none dark:focus-visible:ring-offset-gray-900 ${VARIANTS[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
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
