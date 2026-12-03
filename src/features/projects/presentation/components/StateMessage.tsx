import type { ReactNode } from 'react';

type Props = {
    icon: ReactNode;
    title: string;
    description?: string;
    action?: ReactNode;
    tone?: 'neutral' | 'error';
};

/** Empty / error placeholder used inside project screens. */
export function StateMessage({ icon, title, description, action, tone = 'neutral' }: Props) {
    return (
        <div
            role={tone === 'error' ? 'alert' : undefined}
            className="flex flex-col items-center rounded-xl border border-dashed border-mist-300 px-6 py-12 text-center dark:border-mist-700"
        >
            <span
                className={`grid h-11 w-11 place-items-center rounded-full ${
                    tone === 'error'
                        ? 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400'
                        : 'bg-plum-50 text-plum-700 dark:bg-plum-500/15 dark:text-plum-200'
                }`}
            >
                {icon}
            </span>
            <p className="mt-4 font-display font-semibold tracking-tight text-mist-900 dark:text-mist-50">{title}</p>
            {description && <p className="mt-1 max-w-sm text-sm text-mist-600 dark:text-mist-400">{description}</p>}
            {action && <div className="mt-5">{action}</div>}
        </div>
    );
}
