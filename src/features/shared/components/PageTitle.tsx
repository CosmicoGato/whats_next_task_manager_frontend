import type { ReactNode } from 'react';

type Props = {
    title: string;
    subtitle?: string;
    actions?: ReactNode;
};

export function PageTitle({ title, subtitle, actions }: Props) {
    return (
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <h1 className="title">{title}</h1>
                {subtitle && <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>}
            </div>
            {actions && <div className="flex gap-2">{actions}</div>}
        </div>
    );
}
