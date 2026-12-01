import { NavLink } from 'react-router-dom';
import type { NavItem } from '../domain/types/navigation';

type Props = {
    item: NavItem;
    onNavigate?: () => void;
};

export function NavItemLink({ item, onNavigate }: Props) {
    const Icon = item.icon;

    return (
        <li>
            <NavLink
                to={item.to}
                end={item.end}
                onClick={onNavigate}
                className={({ isActive }) =>
                    `group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-150 ${
                        isActive
                            ? 'bg-plum-50 text-plum-800 before:absolute before:inset-y-2 before:-left-3 before:w-[3px] before:rounded-r before:bg-now-500 dark:bg-plum-500/15 dark:text-plum-100'
                            : 'text-mist-600 hover:bg-mist-100 hover:text-mist-900 dark:text-mist-400 dark:hover:bg-mist-800 dark:hover:text-mist-100'
                    }`
                }
            >
                <Icon size={18} aria-hidden="true" />
                <span>{item.label}</span>
            </NavLink>
        </li>
    );
}
