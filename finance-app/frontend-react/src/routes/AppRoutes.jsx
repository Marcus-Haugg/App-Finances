import { Routes, Route } from 'react-router-dom';
import Dashboard from '../views/pages/Dashboard';
import Transactions from '../views/pages/Transactions';
import Summary from '../views/pages/Summary';
import AppLayout from '../views/layout/AppLayout';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<AppLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="transactions" element={<Transactions />} />
                <Route path="summary" element={<Summary />} />
            </Route>
        </Routes>
    );
};

export default AppRoutes;
