import Modal from './Modal';
import Button from './Button';
import './Confirmation.css';

function Confirmation({
    title = '¿Estás seguro?',
    message,
    confirmText = 'Confirmar',
    cancelText = 'Cancelar',
    onConfirm,
    onCancel,
    loading = false
}) {
    return (
        <Modal title={title} onClose={onCancel}>
            <div className="confirmation">
                <p>{message}</p>

                <div className="confirmation-actions">
                    <Button
                        variant="secondary"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        {cancelText}
                    </Button>

                    <Button
                        variant="danger"
                        onClick={onConfirm}
                        disabled={loading}
                    >
                        {loading ? 'Procesando...' : confirmText}
                    </Button>
                </div>
            </div>
        </Modal>
    );
}

export default Confirmation;