import type { ReactNode } from 'react';

type Props = {
    title: string;
    description: ReactNode;
};

export function AuthHeading({ title, description }: Props) {
    return (
        <header className="flex flex-col gap-2">
            <h1 className="title">{title}</h1>
            <p className="text-sm leading-relaxed text-mist-600 dark:text-mist-400">{description}</p>
        </header>
    );
}
