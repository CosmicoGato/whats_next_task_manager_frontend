import { useMutation, useQuery } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { PageTitle, useNotification } from '@/features/shared/shared';
import { toPath } from '@/router/paths';
import { ProjectForm } from '../components/ProjectForm';
import { ProjectLoadError } from '../components/ProjectLoadError';
import { projectKeys, useProjects } from '../hooks/useProjects';
import type { ProjectForm as ProjectFormValues } from '../../domain/types/types';

export function EditProject() {
    const { projectId = '' } = useParams();
    const { getProject, updateProject } = useProjects();
    const notification = useNotification();
    const navigate = useNavigate();

    const { data: project, isPending, isError, error } = useQuery({
        queryKey: projectKeys.detail(projectId),
        queryFn: () => getProject(projectId),
    });

    const mutation = useMutation({
        mutationFn: (payload: ProjectFormValues) => updateProject(projectId, payload),
        onSuccess: () => {
            notification.success('Proyecto actualizado');
            navigate(toPath.projectDetail(projectId));
        },
        onError: (error) => notification.error(error.message),
    });

    if (isError) return <ProjectLoadError message={error.message} />;

    return (
        <div className="mx-auto max-w-2xl">
            <PageTitle title="Editar proyecto" subtitle={project?.name ?? 'Cargando…'} />
            {isPending ? (
                <div className="card h-80 motion-safe:animate-pulse" aria-busy="true" />
            ) : (
                <ProjectForm
                    defaultValues={{ name: project.name, description: project.description }}
                    submitLabel="Guardar cambios"
                    pendingLabel="Guardando…"
                    isPending={mutation.isPending}
                    cancelTo={toPath.projectDetail(projectId)}
                    onSubmit={mutation.mutate}
                />
            )}
        </div>
    );
}
