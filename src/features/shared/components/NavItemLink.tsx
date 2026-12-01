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
                    `group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ease-out ${
                        isActive
                            ? 'bg-blue-50 text-blue-700 shadow-sm dark:bg-blue-500/15 dark:text-blue-300'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100'
                    }`
                }
            >
                <Icon size={20} className="transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                <span>{item.label}</span>
            </NavLink>
        </li>
    );
}
