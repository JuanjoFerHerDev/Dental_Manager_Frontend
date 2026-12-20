import { useState, useEffect } from 'react';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';

import WorkerForm from '../components/workers/WorkerForm';
import Button from '../components/userInterface/Button';
import Input from '../components/userInterface/Input';
import Modal from '../components/userInterface/Modal';
import Confirmation from '../components/userInterface/Confirmation';

import workerService from '../services/workerService';

import './WorkersPage.css';

function WorkersPage() {
    const [showForm, setShowForm] = useState(false);
    const [searchName, setSearchName] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [workerToDeactivate, setWorkerToDeactivate] = useState(null);

    const queryClient = useQueryClient();

    // Debounce de 500 ms
    useEffect(() => {
        const timeout = setTimeout(() => {
            setDebouncedSearch(searchName);
        }, 500);

        return () => clearTimeout(timeout);
    }, [searchName]);

    // Obtener todos los trabajadores
    const {
        data: workers,
        isLoading,
        error
    } = useQuery({
        queryKey: ['workers'],
        queryFn: async () => {
            const response = await workerService.getAllWorkers();
            return response.data;
        },
        enabled: debouncedSearch.trim().length === 0
    });

    // Buscar trabajadores
    const {
        data: searchResults,
        isLoading: isSearchLoading,
        error: searchError
    } = useQuery({
        queryKey: ['workers', 'search', debouncedSearch],
        queryFn: async () => {
            const response = await workerService.searchWorkers(debouncedSearch);
            return response.data;
        },
        enabled: debouncedSearch.trim().length > 0
    });

    // Actualizar lista después de crear un trabajador
    const handleWorkerCreated = () => {
        queryClient.invalidateQueries({
            queryKey: ['workers']
        });
    };

    // Dar de baja a un trabajador
    const deactivateMutation = useMutation({
        mutationFn: (id) => workerService.deactivateWorker(id),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['workers']
            });
            setWorkerToDeactivate(null);
        }
    });

    const handleDeactivate = (id) => {
        setWorkerToDeactivate(id);
    };

    const confirmDeactivate = () => {
        deactivateMutation.mutate(workerToDeactivate);
    };

    const displayedWorkers = debouncedSearch.trim()
        ? searchResults || []
        : workers || [];

    const loading = debouncedSearch.trim()
        ? isSearchLoading
        : isLoading;

    return (
        <div className="workers-page">

            <header className="workers-header">
                <h1>Gestión de trabajadores</h1>
            </header>

            <div className="workers-toolbar">
                <div className="workers-search">
                    <Input
                        placeholder="Buscar trabajador por nombre..."
                        value={searchName}
                        onChange={(e) => setSearchName(e.target.value)}
                    />
                </div>

                <Button onClick={() => setShowForm(true)}>
                    + Nuevo trabajador
                </Button>
            </div>

            {loading && <p>Cargando trabajadores...</p>}

            {error && !debouncedSearch && (
                <p>No se han podido cargar los trabajadores.</p>
            )}

            {searchError && debouncedSearch && (
                <p>No se han encontrado trabajadores.</p>
            )}

            {!loading && !error && !searchError && (
                displayedWorkers.length > 0 ? (
                    <div className="workers-table-container">
                        <table className="workers-table">
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Apellidos</th>
                                    <th>DNI</th>
                                    <th>Teléfono</th>
                                    <th>Email</th>
                                    <th>Puesto</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>

                            <tbody>
                                {displayedWorkers.map((worker) => (
                                    <tr key={worker.id}>
                                        <td>{worker.name}</td>
                                        <td>{worker.lastName}</td>
                                        <td>{worker.dni}</td>
                                        <td>{worker.phoneNumber}</td>
                                        <td>{worker.email || '-'}</td>
                                        <td>{worker.role || '-'}</td>
                                        <td>
                                            <Button
                                                variant="danger"
                                                size="small"
                                                onClick={() => handleDeactivate(worker.id)}
                                                disabled={deactivateMutation.isPending}
                                            >
                                                Dar de baja
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p>No hay trabajadores para mostrar.</p>
                )
            )}

            {deactivateMutation.isError && (
                <p className="form-error">
                    No se ha podido dar de baja al trabajador.
                </p>
            )}

            {showForm && (
                <Modal
                    title="Nuevo trabajador"
                    onClose={() => setShowForm(false)}
                >
                    <WorkerForm
                        onClose={() => setShowForm(false)}
                        onWorkerCreated={handleWorkerCreated}
                    />
                </Modal>
            )}

            {workerToDeactivate && (
                <Confirmation
                    title="Dar de baja al trabajador"
                    message="¿Estás seguro de que quieres dar de baja a este trabajador?"
                    confirmText="Dar de baja"
                    cancelText="Cancelar"
                    onConfirm={confirmDeactivate}
                    onCancel={() => setWorkerToDeactivate(null)}
                    loading={deactivateMutation.isPending}
                />
            )}

        </div>
    );
}

export default WorkersPage;