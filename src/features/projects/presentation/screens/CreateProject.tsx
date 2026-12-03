import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { PageTitle, useNotification } from '@/features/shared/shared';
import { paths, toPath } from '@/router/paths';
import { ProjectForm } from '../components/ProjectForm';
import { useProjects } from '../hooks/useProjects';

export function CreateProject() {
    const { createProject } = useProjects();
    const notification = useNotification();
    const navigate = useNavigate();

    const { mutate, isPending } = useMutation({
        mutationFn: createProject,
        onSuccess: (project) => {
            notification.success('Proyecto creado');
            navigate(toPath.projectDetail(project.id));
        },
        onError: (error) => notification.error(error.message),
    });

    return (
        <div className="mx-auto max-w-2xl">
            <PageTitle title="Nuevo proyecto" subtitle="Dale un nombre claro y describe qué se busca lograr." />
            <ProjectForm
                submitLabel="Crear proyecto"
                pendingLabel="Creando…"
                isPending={isPending}
                cancelTo={paths.projects}
                onSubmit={mutate}
            />
        </div>
    );
}
