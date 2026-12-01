import { useState } from 'react';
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
};

export function PasswordFormField<T extends FieldValues>({
    label,
    name,
    register,
    validation,
    errorMessage,
    placeholder,
    autoComplete = 'current-password',
}: Props<T>) {
    const [visible, setVisible] = useState(false);

    return (
        <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor={name}>
                {label}
            </label>

            <div className="relative w-full">
                <input
                    {...register(name, validation)}
                    id={name}
                    type={visible ? 'text' : 'password'}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    aria-invalid={!!errorMessage}
                    className={`pr-10 ${errorMessage ? 'text_form_field_error' : 'text_form_field'}`}
                />

                <button
                    type="button"
                    onClick={() => setVisible((v) => !v)}
                    aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-gray-400 transition-colors hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
                >
                    {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
            </div>

            {errorMessage && <p className="text-xs text-red-500 dark:text-red-400">{errorMessage}</p>}
        </div>
    );
}
