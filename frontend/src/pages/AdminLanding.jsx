import React, { useContext } from 'react';
import { Link } from 'react-router-dom'; 
import { UserContext } from '../context/UserContext.jsx'; // Path fixed: ./context/
import AdminNavbar from '../components/AdminNavbar.jsx'; // Path fixed: ./components/

export default function AdminLanding() {
    const { user } = useContext(UserContext);
    
    // Loading State
    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded-full animate-pulse bg-blue-500"></div>
                    <div className="w-4 h-4 rounded-full animate-pulse bg-blue-500 delay-75"></div>
                    <div className="w-4 h-4 rounded-full animate-pulse bg-blue-500 delay-150"></div>
                    <p className="text-xl text-gray-700 ml-3">Loading Admin Dashboard...</p>
                </div>
            </div>
        );
    }
    
    // Access Denied for non-admins 
    if (user.role !== 'admin') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="bg-white p-8 rounded-xl shadow-lg border border-red-200 text-center">
                    <h2 className="text-3xl font-bold text-red-600 mb-4">Access Denied!</h2>
                    <p className="text-gray-700 mb-6">You do not have administrative privileges to view this page.</p>
                    <Link to="/" className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition transform hover:scale-105">
                        Go to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 font-sans text-gray-900">
            
            <AdminNavbar /> 

            <div className="container mx-auto px-6 py-24 pt-32"> {/* pt-32 for navbar spacing */}
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-extrabold text-gray-900 mb-4 animate-fadeInDown">
                        Welcome to Admin Control!
                    </h1>
                    <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed animate-fadeInUp">
                        Manage users, workspaces, and system settings with ease. Your ultimate hub for SyncSpace operations.
                    </p>
                </div>

                {/* Management Quick Links (Only Quick Actions remain) */}
                <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center animate-fadeInLeft">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    
                    {/* Team Invite / Member Management */}
                    <ActionCard 
                        title="Team/Member Invites" 
                        description="View database members and send invitations via NodeMailer." 
                        link="/member-invite" 
                        icon="📧" 
                        color="from-purple-400 to-indigo-600"
                    />

                    {/* Start Working (New Card) */}
                    <ActionCard 
                        title="Start Working" 
                        description="Start working with your workspaces and collaborate efficiently." 
                        link="/admin-workspaces" 
                        icon="🚀" 
                        color="from-pink-400 to-rose-600"
                    />

                    {/* Workspace Creation */}
                    <ActionCard 
                        title="Create New Workspace" 
                        description="Define a new workspace, set initial permissions, and assign an owner." 
                        link="/admin-create-workspace" 
                        icon="➕" 
                        color="from-green-400 to-teal-600"
                    />

                    {/* Workspace Settings */}
                    <ActionCard 
                        title="Workspace Settings" 
                        description="Configure and manage existing shared workspaces, permissions." 
                        link="/admin-workspace-SETTINGS" 
                        icon="💼" 
                        color="from-green-400 to-green-600"
                    />
                    
                    

                </div>
            </div>

            {/* Footer */}
            <footer className="bg-white shadow-inner p-6 text-center text-gray-600 mt-16">
                <p>&copy; {new Date().getFullYear()} SyncSpace Admin. All rights reserved.</p>
            </footer>
        </div>
    );
}

// NOTE: StatCard component has been removed.

const ActionCard = ({ title, description, link, icon, color }) => (
    <Link to={link} className={`block bg-white p-8 rounded-xl shadow-lg border border-gray-200 transform hover:-translate-y-2 hover:shadow-2xl transition duration-300 relative overflow-hidden group`}>
        <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}></div>
        <div className="relative">
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{icon}</div>
            <h4 className="text-2xl font-bold text-gray-800 mb-2">{title}</h4>
            <p className="text-md text-gray-600">{description}</p>
            <span className="mt-4 inline-block text-blue-600 font-semibold group-hover:underline transition">
                Manage <span className="group-hover:translate-x-1 inline-block transition-transform">&rarr;</span>
            </span>
        </div>
    </Link>
);
