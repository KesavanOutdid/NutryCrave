import React from 'react';
import { Routes, Route } from 'react-router-dom';
import WebsiteRoutes from './constants/WebsiteRoutes';
import DashboardRoutes from './constants/DashboardRoutes';

const App = () => {
    return (
        <Routes>
            <Route path="/*" element={<WebsiteRoutes />} />
            <Route path="/admin/*" element={<DashboardRoutes />} />
        </Routes>
    );
};

export default App;
