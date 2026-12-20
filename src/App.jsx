import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PatientsPage from './pages/PatientsPage';
import WorkersPage from './pages/WorkersPage';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/patients" element={<PatientsPage />} />
                <Route path="*" element={<Navigate to="/patients" />} />
                <Route path="/workers" element={<WorkersPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;