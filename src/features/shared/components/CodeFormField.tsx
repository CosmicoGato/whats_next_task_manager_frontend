import type { FieldValues, Path, RegisterOptions, UseFormRegister } from 'react-hook-form';

type Props<T extends FieldValues> = {
    label: string;
    name: Path<T>;
    register: UseFormRegister<T>;
    validation?: RegisterOptions<T, Path<T>>;
    errorMessage?: string;
    length?: number;
};

/** One-time code input: uppercase letters and digits (e.g. the 6-character codes sent by email). */
export function CodeFormField<T extends FieldValues>({
    label,
    name,
    register,
    validation,
    errorMessage,
    length = 6,
}: Props<T>) {
    const errorId = `${name}-error`;
    const field = register(name, validation);

    return (
        <div className="flex flex-col gap-1.5">
            <label className="field_label" htmlFor={name}>
                {label}
            </label>

            <input
                {...field}
                onChange={(event) => {
                    event.target.value = event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, length);
                    return field.onChange(event);
                }}
                id={name}
                type="text"
                inputMode="text"
                autoCapitalize="characters"
                autoCorrect="off"
                spellCheck={false}
                autoComplete="one-time-code"
                placeholder={'•'.repeat(length)}
                aria-invalid={!!errorMessage}
                aria-describedby={errorMessage ? errorId : undefined}
                className={`py-3 text-center font-mono text-2xl font-semibold tracking-[0.6em] indent-[0.6em] placeholder:text-mist-300 dark:placeholder:text-mist-700 ${
                    errorMessage ? 'text_form_field_error' : 'text_form_field'
                }`}
            />

            {errorMessage && (
                <p id={errorId} className="field_error">
                    {errorMessage}
                </p>
            )}
        </div>
    );
}
