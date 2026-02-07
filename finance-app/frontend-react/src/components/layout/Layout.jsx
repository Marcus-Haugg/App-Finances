import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import './Layout.css';

const Layout = () => {
    return (
        <div className="app-container">
            <main className="main-content">
                <Outlet />
            </main>
            <Navbar />
        </div>
    );
};

export default Layout;
