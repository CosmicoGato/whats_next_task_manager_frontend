import { FolderKanban, LayoutDashboard } from 'lucide-react';
import type { NavItem } from '@/features/shared/shared';
import { paths } from './paths';

export const navigation: NavItem[] = [
    { to: paths.dashboard, label: 'Dashboard', icon: LayoutDashboard },
    { to: paths.projects, label: 'Proyectos', icon: FolderKanban },
];
