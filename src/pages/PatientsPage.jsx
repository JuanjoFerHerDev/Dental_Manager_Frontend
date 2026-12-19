
import { useState, useEffect } from 'react';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';

import PatientForm from '../components/patients/PatientForm';
import Button from '../components/userInterface/Button';
import Input from '../components/userInterface/Input';
import Modal from '../components/userInterface/Modal';
import Confirmation from '../components/userInterface/Confirmation';
import './PatientsPage.css';

import patientService from '../services/patientService';

function PatientsPage() {
    const [showForm, setShowForm] = useState(false);
    const [searchName, setSearchName] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [patientToDeactivate, setPatientToDeactivate] = useState(null);

    const queryClient = useQueryClient();

    // Debounce de 500 ms
    useEffect(() => {
        const timeout = setTimeout(() => {
            setDebouncedSearch(searchName);
        }, 500);

        return () => clearTimeout(timeout);
    }, [searchName]);

    // Obtener todos los pacientes
    const {
        data: patients,
        isLoading,
        error
    } = useQuery({
        queryKey: ['patients'],
        queryFn: async () => {
            const response = await patientService.getAllPatients();
            return response.data;
        },
        enabled: debouncedSearch.trim().length === 0
    });

    // Buscar pacientes
    const {
        data: searchResults,
        isLoading: isSearchLoading,
        error: searchError
    } = useQuery({
        queryKey: ['patients', 'search', debouncedSearch],
        queryFn: async () => {
            const response = await patientService.searchPatients(debouncedSearch);
            return response.data;
        },
        enabled: debouncedSearch.trim().length > 0
    });

    // Dar de baja a un paciente
    const deactivateMutation = useMutation({
        mutationFn: (id) => patientService.deactivatePatient(id),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['patients']
            });
        }
    });

    const handlePatientCreated = () => {
        queryClient.invalidateQueries({
            queryKey: ['patients']
        });
    };

    const handleDeactivate = (id) => {
    setPatientToDeactivate(id);
};
const confirmDeactivate = () => {
    deactivateMutation.mutate(patientToDeactivate, {
        onSuccess: () => {
            setPatientToDeactivate(null);
        }
    });
};

    const displayedPatients = debouncedSearch.trim()
        ? searchResults || []
        : patients || [];

    const loading = debouncedSearch.trim()
        ? isSearchLoading
        : isLoading;

    return (
    <div className="patients-page">

        <header className="patients-header">
            <h1>Gestión de pacientes</h1>
        </header>

        <div className="patients-toolbar">
            <div className="patients-search">
                <Input
                    placeholder="Buscar paciente por nombre..."
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                />
            </div>

            <Button onClick={() => setShowForm(true)}>
                + Nuevo paciente
            </Button>
        </div>

        {loading && <p>Cargando pacientes...</p>}

        {error && !debouncedSearch && (
            <p>No se han podido cargar los pacientes.</p>
        )}

        {searchError && debouncedSearch && (
            <p>No se han encontrado pacientes.</p>
        )}

        {!loading && !error && !searchError && (
            displayedPatients.length > 0 ? (
                <div className="patients-table-container">
                    <table className="patients-table">
                        <thead>
                            <tr>
                                <th>Nombre</th>
                                <th>Apellidos</th>
                                <th>DNI</th>
                                <th>Teléfono</th>
                                <th>Email</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>
                            {displayedPatients.map((patient) => (
                                <tr key={patient.id}>
                                    <td>{patient.name}</td>
                                    <td>{patient.lastName}</td>
                                    <td>{patient.dni}</td>
                                    <td>{patient.phoneNumber}</td>
                                    <td>{patient.email || '-'}</td>
                                    <td>
                                        <Button
                                            variant="danger"
                                            size="small"
                                            onClick={() => handleDeactivate(patient.id)}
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
                <p>No hay pacientes para mostrar.</p>
            )
        )}

        {deactivateMutation.isError && (
            <p className="form-error">
                No se ha podido dar de baja al paciente.
            </p>
        )}

        {showForm && (
            <Modal
                title="Nuevo paciente"
                onClose={() => setShowForm(false)}
            >
                <PatientForm
                    onClose={() => setShowForm(false)}
                    onPatientCreated={handlePatientCreated}
                />
            </Modal>
        )}

{patientToDeactivate && (
    <Confirmation
        title="Dar de baja al paciente"
        message="¿Estás seguro de que quieres dar de baja a este paciente?"
        confirmText="Dar de baja"
        cancelText="Cancelar"
        onConfirm={confirmDeactivate}
        onCancel={() => setPatientToDeactivate(null)}
        loading={deactivateMutation.isPending}
    />
)}
    </div>
);
}

export default PatientsPage;