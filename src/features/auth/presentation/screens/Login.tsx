import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { env } from '@/config/env';
import { AppLogo, Button, PasswordFormField, TextFormField, useNotification } from '@/features/shared/shared';
import { paths } from '@/router/paths';
import { useAuth } from '../hooks/useAuth';
import type { LoginForm } from '../../domain/types/types';

export function Login() {
    const { signIn } = useAuth();
    const notification = useNotification();

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<LoginForm>({ defaultValues: { username: '', password: '' } });

    const { mutate, isPending } = useMutation({
        mutationFn: signIn,
        onError: (error) => {
            notification.error(error.message);
            setValue('password', '');
        },
    });

    return (
        <div className="grid min-h-screen place-items-center px-4 py-8 sm:px-6">
            <div className="flex w-full flex-col sm:w-md">
                <form className="form" onSubmit={handleSubmit((data) => mutate(data))} noValidate>
                    <div className="mb-2 flex flex-col items-center gap-3">
                        <AppLogo size="lg" />
                        <h1 className="text-center text-2xl font-bold">Iniciar sesión</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{env.appName}</p>
                    </div>

                    <TextFormField<LoginForm>
                        name="username"
                        label="Usuario"
                        placeholder="Ingrese su usuario"
                        autoComplete="username"
                        register={register}
                        validation={{ required: 'El usuario es requerido' }}
                        errorMessage={errors.username?.message}
                    />

                    <PasswordFormField<LoginForm>
                        name="password"
                        label="Contraseña"
                        placeholder="Contraseña"
                        register={register}
                        validation={{ required: 'La contraseña es requerida' }}
                        errorMessage={errors.password?.message}
                    />

                    <Button type="submit" loading={isPending} fullWidth>
                        {isPending ? 'Iniciando sesión…' : 'Iniciar sesión'}
                    </Button>

                    <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                        ¿No tienes cuenta?{' '}
                        <Link to={paths.register} className="font-medium text-blue-600 hover:underline dark:text-blue-400">
                            Regístrate
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
