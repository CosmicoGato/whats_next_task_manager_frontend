import type { FieldValues, Path, RegisterOptions, UseFormRegister } from 'react-hook-form';

type Props<T extends FieldValues> = {
    label: string;
    name: Path<T>;
    /** DOM id; defaults to `name`. Set it when two forms with the same field names share a page. */
    id?: string;
    register: UseFormRegister<T>;
    validation?: RegisterOptions<T, Path<T>>;
    errorMessage?: string;
    placeholder?: string;
    rows?: number;
};

export function TextAreaFormField<T extends FieldValues>({
    label,
    name,
    id = name,
    register,
    validation,
    errorMessage,
    placeholder,
    rows = 4,
}: Props<T>) {
    const errorId = `${id}-error`;

    return (
        <div className="flex flex-col gap-1.5">
            <label className="field_label" htmlFor={id}>
                {label}
            </label>

            <textarea
                {...register(name, validation)}
                id={id}
                rows={rows}
                placeholder={placeholder}
                aria-invalid={!!errorMessage}
                aria-describedby={errorMessage ? errorId : undefined}
                className={`resize-y ${errorMessage ? 'text_form_field_error' : 'text_form_field'}`}
            />

            {errorMessage && (
                <p id={errorId} className="field_error">
                    {errorMessage}
                </p>
            )}
        </div>
    );
}
