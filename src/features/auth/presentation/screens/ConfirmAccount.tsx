import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { Button, CodeFormField, useNotification } from '@/features/shared/shared';
import { AuthHeading } from '../components/AuthHeading';
import { useAuth } from '../hooks/useAuth';
import { rules } from '../validations';
import type { ConfirmAccountForm } from '../../domain/types/types';

export function ConfirmAccount() {
    const { user, confirmAccount, resendConfirmationToken, signOut } = useAuth();
    const notification = useNotification();

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<ConfirmAccountForm>({ defaultValues: { token: '' } });

    const confirm = useMutation({
        mutationFn: confirmAccount,
        onSuccess: (message) => notification.success(message),
        onError: (error) => {
            notification.error(error.message);
            setValue('token', '');
        },
    });

    const resend = useMutation({
        mutationFn: resendConfirmationToken,
        onSuccess: () => notification.success(`Enviamos un código nuevo a ${user?.email}.`),
        onError: (error) => notification.error(error.message),
    });

    return (
        <form className="form" onSubmit={handleSubmit(({ token }) => confirm.mutate(token))} noValidate>
            <AuthHeading
                title="Confirma tu correo"
                description={
                    <>
                        Escribe el código de 6 caracteres que enviamos a{' '}
                        <strong className="font-semibold text-mist-900 dark:text-mist-100">{user?.email}</strong>. Vence
                        en 1 hora.
                    </>
                }
            />

            <CodeFormField<ConfirmAccountForm>
                name="token"
                label="Código de confirmación"
                register={register}
                validation={rules.code()}
                errorMessage={errors.token?.message}
            />

            <Button type="submit" loading={confirm.isPending} fullWidth>
                {confirm.isPending ? 'Confirmando…' : 'Confirmar cuenta'}
            </Button>

            <div className="form_footer flex flex-col items-center gap-2">
                <p>
                    ¿No te llegó?{' '}
                    <button
                        type="button"
                        className="link cursor-pointer disabled:cursor-wait disabled:opacity-60"
                        onClick={() => resend.mutate()}
                        disabled={resend.isPending}
                    >
                        {resend.isPending ? 'Enviando código…' : 'Enviar un código nuevo'}
                    </button>
                </p>
                <button type="button" className="link_muted cursor-pointer" onClick={signOut}>
                    Usar otra cuenta
                </button>
            </div>
        </form>
    );
}
