import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { toPath } from '@/router/paths';
import { formatDate } from '../labels';
import type { Project } from '../../domain/types/types';

export function ProjectCard({ project }: { project: Project }) {
    return (
        <li>
            <Link
                to={toPath.projectDetail(project.id)}
                className="group card flex h-full flex-col gap-3 transition-[border-color,box-shadow] duration-150 hover:border-plum-300 hover:shadow-[0_4px_20px_-8px_var(--color-plum-300)] dark:hover:border-plum-600 dark:hover:shadow-none"
            >
                <div className="flex items-start justify-between gap-3">
                    <h2 className="font-display text-base leading-snug font-semibold tracking-tight text-mist-900 dark:text-mist-50">
                        {project.name}
                    </h2>
                    <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                        className="shrink-0 text-mist-300 transition-colors group-hover:text-now-500 dark:text-mist-600"
                    />
                </div>

                <p className="line-clamp-3 flex-1 text-sm text-mist-600 dark:text-mist-400">{project.description}</p>

                <p className="border-t border-mist-100 pt-3 font-mono text-[0.6875rem] tracking-wide text-mist-500 uppercase dark:border-mist-800">
                    Actualizado {formatDate(project.updatedAt)}
                </p>
            </Link>
        </li>
    );
}

export function ProjectCardSkeleton() {
    return (
        <li aria-hidden="true" className="card flex h-44 flex-col gap-3 motion-safe:animate-pulse">
            <span className="h-4 w-2/3 rounded bg-mist-200 dark:bg-mist-800" />
            <span className="h-3 w-full rounded bg-mist-100 dark:bg-mist-800/60" />
            <span className="h-3 w-5/6 rounded bg-mist-100 dark:bg-mist-800/60" />
            <span className="mt-auto h-3 w-1/3 rounded bg-mist-100 dark:bg-mist-800/60" />
        </li>
    );
}
