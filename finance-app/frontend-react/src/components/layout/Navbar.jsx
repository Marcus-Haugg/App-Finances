import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

// Simple SVG Icons
const HomeIcon = () => (
    <svg viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg>
);

const PlusIcon = () => (
    <svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" /></svg>
);

const HistoryIcon = () => (
    <svg viewBox="0 0 24 24"><path d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z" /></svg>
);

const Navbar = () => {
    return (
        <nav className="navbar">
            {/* Container wrapper might be needed for desktop alignment if strictly following grid */}
            <NavLink
                to="/"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
                <HomeIcon />
                <span>Início</span>
            </NavLink>

            <NavLink
                to="/add"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
                <PlusIcon />
                <span>Novo</span>
            </NavLink>

            {/* Placeholder for future History/Report view */}
            <NavLink
                to="/history"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
                <HistoryIcon />
                <span>Histórico</span>
            </NavLink>

        </nav>
    );
};

export default Navbar;
