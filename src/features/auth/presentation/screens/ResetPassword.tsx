import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button, CodeFormField, PasswordFormField, TextFormField, useNotification } from '@/features/shared/shared';
import { paths } from '@/router/paths';
import { AuthHeading } from '../components/AuthHeading';
import { useAuth } from '../hooks/useAuth';
import { rules } from '../validations';
import type { ResetPasswordForm } from '../../domain/types/types';

export function ResetPassword() {
    const { resetPassword } = useAuth();
    const notification = useNotification();
    const navigate = useNavigate();
    const location = useLocation();
    const email = (location.state as { email?: string } | null)?.email ?? '';

    const {
        register,
        handleSubmit,
        getValues,
        setValue,
        formState: { errors },
    } = useForm<ResetPasswordForm>({
        defaultValues: { email, token: '', password: '', passwordConfirmation: '' },
    });

    const { mutate, isPending } = useMutation({
        mutationFn: resetPassword,
        onSuccess: (message) => {
            notification.success(message);
            navigate(paths.login, { replace: true });
        },
        onError: (error) => {
            notification.error(error.message);
            setValue('token', '');
        },
    });

    const onSubmit = ({ email, token, password }: ResetPasswordForm) => mutate({ email, token, password });

    return (
        <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <AuthHeading
                title="Crea una contraseña nueva"
                description="Usa el código que enviamos a tu correo. Vence en 1 hora."
            />

            <div className="flex flex-col gap-4">
                <TextFormField<ResetPasswordForm>
                    name="email"
                    type="email"
                    label="Correo electrónico"
                    placeholder="nombre@empresa.com"
                    autoComplete="email"
                    register={register}
                    validation={rules.email()}
                    errorMessage={errors.email?.message}
                />

                <CodeFormField<ResetPasswordForm>
                    name="token"
                    label="Código de recuperación"
                    register={register}
                    validation={rules.code()}
                    errorMessage={errors.token?.message}
                />

                <div className="grid gap-4 sm:grid-cols-2">
                    <PasswordFormField<ResetPasswordForm>
                        name="password"
                        label="Contraseña nueva"
                        autoComplete="new-password"
                        register={register}
                        validation={rules.newPassword()}
                        errorMessage={errors.password?.message}
                    />

                    <PasswordFormField<ResetPasswordForm>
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
                {isPending ? 'Guardando…' : 'Guardar contraseña'}
            </Button>

            <p className="form_footer">
                ¿No tienes un código?{' '}
                <Link to={paths.forgotPassword} className="link">
                    Solicitar uno
                </Link>
            </p>
        </form>
    );
}
