const SIZES = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-14 w-14',
};

/** Three schedule bars and the amber "today" marker: the next task starts where the line is. */
export function AppLogo({ size = 'md' }: { size?: keyof typeof SIZES }) {
    return (
        <div
            className={`flex shrink-0 items-center justify-center rounded-[28%] bg-plum-700 ring-1 ring-white/10 dark:bg-plum-800 ${SIZES[size]}`}
        >
            <svg viewBox="0 0 24 24" className="h-[62%] w-[62%]" aria-hidden="true">
                <rect x="2" y="4" width="9" height="3" rx="1.5" fill="#fff" fillOpacity="0.45" />
                <rect x="5" y="10.5" width="10" height="3" rx="1.5" fill="#fff" fillOpacity="0.85" />
                <rect x="13" y="17" width="9" height="3" rx="1.5" fill="var(--color-now-400)" />
                <rect x="12" y="1" width="1.5" height="22" rx="0.75" fill="var(--color-now-400)" />
            </svg>
        </div>
    );
}
