import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';

const Layout = ({ userInfo, handleLogout }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    return (
        <div className="layout-wrapper layout-content-navbar">
            <div className="layout-container">
                <Sidebar isOpen={isSidebarOpen} />
                <div className="layout-page">
                    <Header userInfo={userInfo} handleLogout={handleLogout} toggleSidebar={toggleSidebar} />
                    <div className="content-wrapper">
                        <Outlet />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Layout;
