import { useState, type ReactNode } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import type { FieldValues, Path, RegisterOptions, UseFormRegister } from 'react-hook-form';

type Props<T extends FieldValues> = {
    label: string;
    name: Path<T>;
    register: UseFormRegister<T>;
    validation?: RegisterOptions<T, Path<T>>;
    errorMessage?: string;
    placeholder?: string;
    autoComplete?: string;
    /** Optional element shown at the right of the label (e.g. "Forgot your password?" link). */
    labelAction?: ReactNode;
};

export function PasswordFormField<T extends FieldValues>({
    label,
    name,
    register,
    validation,
    errorMessage,
    placeholder,
    autoComplete = 'current-password',
    labelAction,
}: Props<T>) {
    const [visible, setVisible] = useState(false);
    const errorId = `${name}-error`;

    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-3">
                <label className="field_label" htmlFor={name}>
                    {label}
                </label>
                {labelAction}
            </div>

            <div className="relative w-full">
                <input
                    {...register(name, validation)}
                    id={name}
                    type={visible ? 'text' : 'password'}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    aria-invalid={!!errorMessage}
                    aria-describedby={errorMessage ? errorId : undefined}
                    className={`pr-11 ${errorMessage ? 'text_form_field_error' : 'text_form_field'}`}
                />

                <button
                    type="button"
                    onClick={() => setVisible((v) => !v)}
                    aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-md p-1.5 text-mist-400 transition-colors hover:text-mist-700 dark:text-mist-500 dark:hover:text-mist-200"
                >
                    {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
            </div>

            {errorMessage && (
                <p id={errorId} className="field_error">
                    {errorMessage}
                </p>
            )}
        </div>
    );
}
