
import { useState, useEffect } from 'react';

import workerService from '../../services/workerService';
import Button from '../userInterface/Button';
import Input from '../userInterface/Input';
import '../userInterface/Form.css';

function WorkerForm({ onClose, onWorkerCreated }) {
    const [formData, setFormData] = useState({
        name: '',
        lastName: '',
        phoneNumber: '',
        email: '',
        dni: '',
        birthDate: '',
        role: '',
        hireDate: '',
        salary: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
    if (!error) return;

    const timer = setTimeout(() => {
        setError('');
    }, 2000);

    return () => clearTimeout(timer);
}, [error]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            setLoading(true);

            await workerService.createWorker({
                ...formData,
                email: formData.email || null,
                birthDate: formData.birthDate || null,
                hireDate: formData.hireDate || null,
                salary: formData.salary === '' ? null : formData.salary
            });

            onWorkerCreated();
            onClose();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'No se ha podido completar el registro.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="form" onSubmit={handleSubmit}>

            <div className="form-group">
                <label htmlFor="name">Nombre *</label>
                <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Introduce el nombre"
                    maxLength={100}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="lastName">Apellidos *</label>
                <Input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Introduce los apellidos"
                    maxLength={150}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="dni">DNI *</label>
                <Input
                    type="text"
                    name="dni"
                    value={formData.dni}
                    onChange={handleChange}
                    placeholder="Introduce el DNI"
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="phoneNumber">Teléfono *</label>
                <Input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="Introduce el teléfono"
                    maxLength={20}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="email">Email</label>
                <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Introduce el email"
                />
            </div>

            <div className="form-group">
                <label htmlFor="birthDate">Fecha de nacimiento</label>
                <Input
                    type="date"
                    name="birthDate"
                    value={formData.birthDate}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label htmlFor="role">Puesto *</label>
                <select
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                >
                    <option value="">Selecciona un puesto</option>
                    <option value="DENTIST">Dentista</option>
                    <option value="ASSISTANT">Auxiliar</option>
                    <option value="SECRETARY">Secretario/a</option>
                    <option value="CLEANER">Limpieza</option>
                    <option value="ADMIN">Administración</option>
                    <option value="MANAGER">Gerente</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="hireDate">Fecha de incorporación</label>
                <Input
                    type="date"
                    name="hireDate"
                    value={formData.hireDate}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label htmlFor="salary">Salario</label>
                <Input
                    type="number"
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    placeholder="Introduce el salario"
                />
            </div>

            {error && (
                <p className="form-error">{error}</p>
            )}

            <div className="form-actions">
                <Button
                    variant="secondary"
                    onClick={onClose}
                    disabled={loading}
                >
                    Cancelar
                </Button>

                <Button
                    type="submit"
                    disabled={loading}
                >
                    {loading ? 'Registrando...' : 'Registrar trabajador'}
                </Button>
            </div>

        </form>
    );
}

export default WorkerForm;