import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router-dom';
import { Button, TextFormField, useNotification } from '@/features/shared/shared';
import { paths } from '@/router/paths';
import { AuthHeading } from '../components/AuthHeading';
import { useAuth } from '../hooks/useAuth';
import { rules } from '../validations';
import type { ForgotPasswordForm } from '../../domain/types/types';

export function ForgotPassword() {
    const { requestPasswordReset } = useAuth();
    const notification = useNotification();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgotPasswordForm>({ defaultValues: { email: '' } });

    const { mutate, isPending } = useMutation({
        mutationFn: requestPasswordReset,
        onSuccess: (_, email) => {
            notification.success(`Enviamos un código a ${email}.`);
            navigate(paths.resetPassword, { state: { email } });
        },
        onError: (error) => notification.error(error.message),
    });

    return (
        <form className="form" onSubmit={handleSubmit(({ email }) => mutate(email))} noValidate>
            <AuthHeading
                title="Recupera tu contraseña"
                description="Te enviaremos un código de 6 caracteres para que crees una contraseña nueva."
            />

            <TextFormField<ForgotPasswordForm>
                name="email"
                type="email"
                label="Correo electrónico"
                placeholder="nombre@empresa.com"
                autoComplete="email"
                register={register}
                validation={rules.email()}
                errorMessage={errors.email?.message}
            />

            <Button type="submit" loading={isPending} fullWidth>
                {isPending ? 'Enviando código…' : 'Enviar código'}
            </Button>

            <div className="form_footer flex flex-col items-center gap-2">
                <p>
                    ¿Ya tienes un código?{' '}
                    <Link to={paths.resetPassword} className="link">
                        Escríbelo aquí
                    </Link>
                </p>
                <Link to={paths.login} className="link_muted">
                    Volver a iniciar sesión
                </Link>
            </div>
        </form>
    );
}
