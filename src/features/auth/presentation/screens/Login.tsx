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
        <form className="flex w-full flex-col gap-6" onSubmit={handleSubmit((data) => mutate(data))} noValidate>
            <AuthHeading title="Inicia sesión para continuar" />

            <div className="flex flex-col gap-4">
                <TextFormField<LoginForm>
                    name="email"
                    type="email"
                    label="Correo electrónico"
                    placeholder="Escribe tu correo"
                    autoComplete="email"
                    register={register}
                    validation={rules.email()}
                    errorMessage={errors.email?.message}
                />

                <PasswordFormField<LoginForm>
                    name="password"
                    label="Contraseña"
                    placeholder="Escribe tu contraseña"
                    register={register}
                    validation={rules.currentPassword()}
                    errorMessage={errors.password?.message}
                />
            </div>

            <Button type="submit" loading={isPending} fullWidth>
                {isPending ? 'Iniciando sesión…' : 'Continuar'}
            </Button>

            <p className="flex flex-col items-center justify-center gap-1.5 text-sm sm:flex-row sm:gap-2.5">
                <Link to={paths.forgotPassword} className="link font-medium">
                    ¿No puedes iniciar sesión?
                </Link>
                <span aria-hidden="true" className="hidden text-mist-400 sm:inline dark:text-mist-600">
                    •
                </span>
                <Link to={paths.register} className="link font-medium">
                    Crear una cuenta
                </Link>
            </p>
        </form>
    );
}
