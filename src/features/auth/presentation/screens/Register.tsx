import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Button, PasswordFormField, TextFormField, useNotification } from '@/features/shared/shared';
import { paths } from '@/router/paths';
import { AuthHeading } from '../components/AuthHeading';
import { useAuth } from '../hooks/useAuth';
import { rules } from '../validations';
import type { RegisterForm } from '../../domain/types/types';

export function Register() {
    const { signUp } = useAuth();
    const notification = useNotification();

    const {
        register,
        handleSubmit,
        getValues,
        formState: { errors },
    } = useForm<RegisterForm>({
        defaultValues: { name: '', email: '', password: '', passwordConfirmation: '' },
    });

    const { mutate, isPending } = useMutation({
        mutationFn: signUp,
        onSuccess: (user) => notification.success(`Cuenta creada. Enviamos un código a ${user.email}.`),
        onError: (error) => notification.error(error.message),
    });

    const onSubmit = ({ name, email, password }: RegisterForm) => mutate({ name: name.trim(), email, password });

    return (
        <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <AuthHeading
                title="Crea tu cuenta"
                description="Después te pediremos el código que enviaremos a tu correo para confirmarla."
            />

            <div className="flex flex-col gap-4">
                <TextFormField<RegisterForm>
                    name="name"
                    label="Nombre completo"
                    placeholder="Ana María López"
                    autoComplete="name"
                    register={register}
                    validation={rules.name()}
                    errorMessage={errors.name?.message}
                />

                <TextFormField<RegisterForm>
                    name="email"
                    type="email"
                    label="Correo electrónico"
                    placeholder="nombre@empresa.com"
                    autoComplete="email"
                    register={register}
                    validation={rules.email()}
                    errorMessage={errors.email?.message}
                />

                <div className="grid gap-4 sm:grid-cols-2">
                    <PasswordFormField<RegisterForm>
                        name="password"
                        label="Contraseña"
                        autoComplete="new-password"
                        register={register}
                        validation={rules.newPassword()}
                        errorMessage={errors.password?.message}
                    />

                    <PasswordFormField<RegisterForm>
                        name="passwordConfirmation"
                        label="Repite la contraseña"
                        autoComplete="new-password"
                        register={register}
                        validation={rules.passwordConfirmation(() => getValues('password'))}
                        errorMessage={errors.passwordConfirmation?.message}
                    />
                </div>
            </div>

            <Button type="submit" loading={isPending} fullWidth>
                {isPending ? 'Creando cuenta…' : 'Crear cuenta'}
            </Button>

            <p className="form_footer">
                ¿Ya tienes cuenta?{' '}
                <Link to={paths.login} className="link">
                    Inicia sesión
                </Link>
            </p>
        </form>
    );
}
