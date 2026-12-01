import { Boxes } from 'lucide-react';

const SIZES = {
    sm: 'h-8 w-8 [&>svg]:h-4 [&>svg]:w-4',
    md: 'h-10 w-10 [&>svg]:h-5 [&>svg]:w-5',
    lg: 'h-14 w-14 [&>svg]:h-7 [&>svg]:w-7',
};

export function AppLogo({ size = 'md' }: { size?: keyof typeof SIZES }) {
    return (
        <div className={`flex shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white ${SIZES[size]}`}>
            <Boxes aria-hidden="true" />
        </div>
    );
}
