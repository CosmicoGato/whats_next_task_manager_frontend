import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Button, PasswordFormField, TextFormField, useNotification } from '@/features/shared/shared';
import { paths } from '@/router/paths';
import { AuthHeading } from '../components/AuthHeading';
import { useAuth } from '../hooks/useAuth';
import { rules } from '../validations';
import type { LoginForm } from '../../domain/types/types';

export function Login() {
    const { signIn } = useAuth();
    const notification = useNotification();

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<LoginForm>({ defaultValues: { email: '', password: '' } });

    const { mutate, isPending } = useMutation({
        mutationFn: signIn,
        onError: (error) => {
            notification.error(error.message);
            setValue('password', '');
        },
    });

    return (
        <form className="form" onSubmit={handleSubmit((data) => mutate(data))} noValidate>
            <AuthHeading title="Inicia sesión" description="Entra para ver los proyectos y tareas de tu equipo." />

            <div className="flex flex-col gap-4">
                <TextFormField<LoginForm>
                    name="email"
                    type="email"
                    label="Correo electrónico"
                    placeholder="nombre@empresa.com"
                    autoComplete="email"
                    register={register}
                    validation={rules.email()}
                    errorMessage={errors.email?.message}
                />

                <PasswordFormField<LoginForm>
                    name="password"
                    label="Contraseña"
                    register={register}
                    validation={rules.currentPassword()}
                    errorMessage={errors.password?.message}
                    labelAction={
                        <Link to={paths.forgotPassword} className="link text-xs">
                            ¿Olvidaste tu contraseña?
                        </Link>
                    }
                />
            </div>

            <Button type="submit" loading={isPending} fullWidth>
                {isPending ? 'Iniciando sesión…' : 'Iniciar sesión'}
            </Button>

            <p className="form_footer">
                ¿Aún no tienes cuenta?{' '}
                <Link to={paths.register} className="link">
                    Crear cuenta
                </Link>
            </p>
        </form>
    );
}
