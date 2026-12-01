import type { FieldValues, Path, RegisterOptions, UseFormRegister } from 'react-hook-form';

type Props<T extends FieldValues> = {
    label: string;
    name: Path<T>;
    register: UseFormRegister<T>;
    validation?: RegisterOptions<T, Path<T>>;
    errorMessage?: string;
    placeholder?: string;
    type?: string;
    autoComplete?: string;
};

export function TextFormField<T extends FieldValues>({
    label,
    name,
    register,
    validation,
    errorMessage,
    placeholder,
    type = 'text',
    autoComplete = 'off',
}: Props<T>) {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor={name}>
                {label}
            </label>

            <input
                {...register(name, validation)}
                id={name}
                type={type}
                placeholder={placeholder}
                autoComplete={autoComplete}
                aria-invalid={!!errorMessage}
                className={errorMessage ? 'text_form_field_error' : 'text_form_field'}
            />

            {errorMessage && <p className="text-xs text-red-500 dark:text-red-400">{errorMessage}</p>}
        </div>
    );
}
