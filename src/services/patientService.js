
import api from './api';

const getAllPatients = () => api.get('/api/patients');

const createPatient = (patient) => api.post('/api/patients', patient);

const searchPatients = (name) =>
    api.get(`/api/patients/search/${encodeURIComponent(name)}`);

const deactivatePatient = (id) =>
    api.put(`/api/patients/${id}/deactivate`);

export default {
    getAllPatients,
    createPatient,
    searchPatients,
    deactivatePatient,
};