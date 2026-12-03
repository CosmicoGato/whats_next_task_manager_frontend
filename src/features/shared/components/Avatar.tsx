const SIZES = {
    sm: 'h-8 w-8 text-[0.6875rem]',
    md: 'h-10 w-10 text-xs',
};

function getInitials(name: string): string {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0]?.toUpperCase() ?? '')
        .join('');
}

export function Avatar({ name, size = 'md' }: { name: string; size?: keyof typeof SIZES }) {
    return (
        <span
            aria-hidden="true"
            className={`inline-flex shrink-0 items-center justify-center rounded-full bg-plum-100 font-display tracking-tight font-bold text-plum-800 dark:bg-plum-800 dark:text-plum-100 ${SIZES[size]}`}
        >
            {getInitials(name)}
        </span>
    );
}
