// frontend/src/components/AdminNavbar.jsx

import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext'; // Context ka path check karein

export default function AdminNavbar() {
    // Context se user details aur logout function nikalein
    const { user, logoutUser } = useContext(UserContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logoutUser(); // User state aur token clear karein
        navigate('/login'); // Login page par redirect karein
    };

    // Agar user ya user.name nahi hai toh null return karein ya loading dikhayein
    if (!user) {
        return null; 
    }

    return (
        <nav className="bg-white shadow-md p-4 flex justify-between items-center sticky w-full z-10 top-0">
            <div className="flex items-center">
                <Link to="/adminlanding" className="text-2xl font-extrabold text-blue-700 tracking-tight">
                    SyncSpace <span className="text-gray-600 text-base font-medium">Admin Panel</span>
                </Link>
            </div>
            
            <div className="flex items-center space-x-4">
                {/* User Info */}
                <span className="text-gray-700 font-medium hidden md:block">
                    Hello, <span className="font-semibold text-blue-600">{user.name}</span> 👋
                </span>
                
                {/* Role Badge */}
                <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                    {user.role ? user.role.toUpperCase() : 'UNKNOWN'}
                </span>
                
                {/* Logout Button */}
                <button
                    onClick={handleLogout}
                    className="px-5 py-2 bg-red-600 text-white rounded-lg font-semibold text-sm hover:bg-red-700 transition shadow-lg"
                >
                    Logout
                </button>
            </div>
        </nav>
    );
}