import { Link } from 'react-router-dom';
import { ArrowLeft, SearchX } from 'lucide-react';
import { paths } from '@/router/paths';
import { StateMessage } from './StateMessage';

export function ProjectLoadError({ message }: { message: string }) {
    return (
        <div className="mx-auto max-w-2xl">
            <StateMessage
                tone="error"
                icon={<SearchX size={20} aria-hidden="true" />}
                title="No pudimos abrir este proyecto"
                description={message}
                action={
                    <Link to={paths.projects} className="link inline-flex items-center gap-1.5 text-sm">
                        <ArrowLeft size={16} aria-hidden="true" />
                        Volver a proyectos
                    </Link>
                }
            />
        </div>
    );
}
