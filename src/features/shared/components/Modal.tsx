import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import { X } from 'lucide-react';

type Props = {
    open: boolean;
    title: string;
    description?: string;
    /** Blocks Escape, the backdrop and the close button (e.g. while a request is running). */
    locked?: boolean;
    /** Hides the corner close button (the content brings its own way out). */
    hideCloseButton?: boolean;
    /** Focus the first form field on open (default). Off when a field sits below the main content. */
    focusFirstField?: boolean;
    className?: string;
    onClose: () => void;
    children: ReactNode;
};

/**
 * Modal built on the native `<dialog>` (focus trap, Escape and backdrop come for free).
 * Content mounts only while open, so forms inside start fresh each time.
 * On open, focus goes to the first form field if there is one (unless `focusFirstField` is off).
 */
export function Modal({
    open,
    title,
    description,
    locked = false,
    hideCloseButton = false,
    focusFirstField = true,
    className = 'max-w-md',
    onClose,
    children,
}: Props) {
    const ref = useRef<HTMLDialogElement>(null);
    const titleId = useId();
    const descriptionId = useId();

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (open && !dialog.open) {
            dialog.showModal();
            if (focusFirstField) dialog.querySelector<HTMLElement>('input, textarea, select')?.focus();
        }
        if (!open && dialog.open) dialog.close();
    }, [open, focusFirstField]);

    return (
        <dialog
            ref={ref}
            onClose={onClose}
            onCancel={(event) => {
                if (locked) event.preventDefault();
            }}
            onClick={(event) => {
                // A click on the dialog element itself (not its content) lands on the backdrop.
                if (event.target === event.currentTarget && !locked) onClose();
            }}
            aria-labelledby={titleId}
            aria-describedby={description ? descriptionId : undefined}
            className={`m-auto w-[calc(100%-2rem)] rounded-xl border border-mist-200 bg-white p-0 text-mist-900 shadow-xl backdrop:bg-plum-950/50 backdrop:backdrop-blur-[2px] dark:border-mist-800 dark:bg-mist-900 dark:text-mist-100 ${className}`}
        >
            {open && (
                <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                            <h2 id={titleId} className="font-display text-lg font-bold tracking-tight">
                                {title}
                            </h2>
                            {description && (
                                <p id={descriptionId} className="mt-2 text-sm text-mist-600 dark:text-mist-400">
                                    {description}
                                </p>
                            )}
                        </div>

                        {!hideCloseButton && (
                            <button
                                type="button"
                                onClick={onClose}
                                disabled={locked}
                                aria-label="Cerrar"
                                className="-mt-1 -mr-2 inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-mist-500 transition-colors hover:bg-mist-100 hover:text-mist-800 disabled:cursor-not-allowed disabled:opacity-50 dark:text-mist-400 dark:hover:bg-mist-800 dark:hover:text-mist-100"
                            >
                                <X size={18} aria-hidden="true" />
                            </button>
                        )}
                    </div>

                    <div className="mt-5">{children}</div>
                </div>
            )}
        </dialog>
    );
}
