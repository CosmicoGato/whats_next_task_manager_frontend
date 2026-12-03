import type { ReactNode } from 'react';

type Props = {
    title: string;
    description?: ReactNode;
};

export function AuthHeading({ title, description }: Props) {
    return (
        <header className="flex flex-col gap-1.5 text-center">
            <h1 className="font-display text-lg font-bold tracking-tight text-mist-900 dark:text-mist-50">{title}</h1>
            {description && <p className="text-sm leading-relaxed text-mist-600 dark:text-mist-400">{description}</p>}
        </header>
    );
}
