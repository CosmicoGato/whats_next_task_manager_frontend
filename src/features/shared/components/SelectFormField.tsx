import { ChevronDown } from 'lucide-react';
import type { FieldValues, Path, RegisterOptions, UseFormRegister } from 'react-hook-form';

export type SelectOption = {
    value: string;
    label: string;
};

type Props<T extends FieldValues> = {
    label: string;
    name: Path<T>;
    /** DOM id; defaults to `name`. Set it when two forms with the same field names share a page. */
    id?: string;
    register: UseFormRegister<T>;
    options: SelectOption[];
    validation?: RegisterOptions<T, Path<T>>;
    errorMessage?: string;
};

export function SelectFormField<T extends FieldValues>({
    label,
    name,
    id = name,
    register,
    options,
    validation,
    errorMessage,
}: Props<T>) {
    const errorId = `${id}-error`;

    return (
        <div className="flex flex-col gap-1.5">
            <label className="field_label" htmlFor={id}>
                {label}
            </label>

            <div className="relative">
                <select
                    {...register(name, validation)}
                    id={id}
                    aria-invalid={!!errorMessage}
                    aria-describedby={errorMessage ? errorId : undefined}
                    className={`cursor-pointer appearance-none pr-10 ${errorMessage ? 'text_form_field_error' : 'text_form_field'}`}
                >
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
                <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-mist-400 dark:text-mist-500"
                />
            </div>

            {errorMessage && (
                <p id={errorId} className="field_error">
                    {errorMessage}
                </p>
            )}
        </div>
    );
}
