import api from './api';

const getAllWorkers = () => api.get('/api/workers');

const createWorker = (worker) => api.post('/api/workers', worker);

const searchWorkers = (name) =>
    api.get(`/api/workers/search/${encodeURIComponent(name)}`);

const deactivateWorker = (id) =>
    api.put(`/api/workers/${id}/deactivate`);

export default {
    getAllWorkers,
    createWorker,
    searchWorkers,
    deactivateWorker
};