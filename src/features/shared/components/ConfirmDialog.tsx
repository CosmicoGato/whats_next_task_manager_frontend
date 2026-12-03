import { Button } from './Button';
import { Modal } from './Modal';

type Props = {
    open: boolean;
    title: string;
    description: string;
    confirmLabel?: string;
    cancelLabel?: string;
    loading?: boolean;
    onConfirm: () => void;
    onClose: () => void;
};

/** Destructive confirmation on top of `Modal`; locked while the action runs. */
export function ConfirmDialog({
    open,
    title,
    description,
    confirmLabel = 'Confirmar',
    cancelLabel = 'Cancelar',
    loading = false,
    onConfirm,
    onClose,
}: Props) {
    return (
        <Modal open={open} title={title} description={description} locked={loading} hideCloseButton onClose={onClose}>
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button variant="secondary" onClick={onClose} disabled={loading}>
                    {cancelLabel}
                </Button>
                <Button variant="danger" onClick={onConfirm} loading={loading}>
                    {confirmLabel}
                </Button>
            </div>
        </Modal>
    );
}
