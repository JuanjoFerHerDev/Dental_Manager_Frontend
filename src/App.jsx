import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PatientsPage from './pages/PatientsPage';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/patients" element={<PatientsPage />} />
                <Route path="*" element={<Navigate to="/patients" />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;