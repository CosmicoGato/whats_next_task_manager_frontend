import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertTriangle, FolderPlus, Plus } from 'lucide-react';
import { Button, PageTitle } from '@/features/shared/shared';
import { paths } from '@/router/paths';
import { ProjectCard, ProjectCardSkeleton } from '../components/ProjectCard';
import { Pagination } from '../components/Pagination';
import { StateMessage } from '../components/StateMessage';
import { projectKeys, useProjects } from '../hooks/useProjects';

const newProjectLink =
    'inline-flex h-11 items-center gap-2 rounded-lg bg-plum-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-plum-800 dark:bg-plum-400 dark:text-plum-950 dark:hover:bg-plum-300';

export function Projects() {
    const { getProjects } = useProjects();
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Math.max(1, Number(searchParams.get('page')) || 1);

    const { data, isPending, isError, error, refetch, isFetching } = useQuery({
        queryKey: projectKeys.list(page),
        queryFn: () => getProjects(page),
        placeholderData: keepPreviousData,
    });

    const goToPage = (next: number) => setSearchParams(next > 1 ? { page: String(next) } : {});

    const subtitle = data
        ? `${data.total} ${data.total === 1 ? 'proyecto' : 'proyectos'} en tu cuenta.`
        : 'Organiza tu trabajo en proyectos y sus tareas.';

    return (
        <div className="mx-auto max-w-5xl">
            <PageTitle
                title="Proyectos"
                subtitle={subtitle}
                actions={
                    <Link to={paths.newProject} className={newProjectLink}>
                        <Plus size={16} aria-hidden="true" />
                        Nuevo proyecto
                    </Link>
                }
            />

            {isPending ? (
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
                    {Array.from({ length: 6 }, (_, i) => (
                        <ProjectCardSkeleton key={i} />
                    ))}
                </ul>
            ) : isError ? (
                <StateMessage
                    tone="error"
                    icon={<AlertTriangle size={20} aria-hidden="true" />}
                    title="No pudimos cargar tus proyectos"
                    description={error.message}
                    action={
                        <Button variant="secondary" onClick={() => refetch()} loading={isFetching}>
                            Reintentar
                        </Button>
                    }
                />
            ) : data.data.length === 0 ? (
                <StateMessage
                    icon={<FolderPlus size={20} aria-hidden="true" />}
                    title={page > 1 ? 'No hay proyectos en esta página' : 'Aún no tienes proyectos'}
                    description={
                        page > 1
                            ? 'Vuelve a la primera página para ver tus proyectos.'
                            : 'Crea tu primer proyecto para empezar a planear lo que sigue.'
                    }
                    action={
                        page > 1 ? (
                            <Button variant="secondary" onClick={() => goToPage(1)}>
                                Ir a la primera página
                            </Button>
                        ) : (
                            <Link to={paths.newProject} className={newProjectLink}>
                                <Plus size={16} aria-hidden="true" />
                                Crear proyecto
                            </Link>
                        )
                    }
                />
            ) : (
                <>
                    <ul
                        className={`grid gap-4 transition-opacity sm:grid-cols-2 lg:grid-cols-3 ${isFetching ? 'opacity-60' : ''}`}
                        aria-busy={isFetching}
                    >
                        {data.data.map((project) => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </ul>
                    <Pagination currentPage={data.currentPage} lastPage={data.lastPage} onChange={goToPage} />
                </>
            )}
        </div>
    );
}
