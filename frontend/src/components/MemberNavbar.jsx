import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext.jsx';

const MemberNavbar = () => {
  const { user, logoutUser } = useContext(UserContext);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // ✅ Logout function (with redirect)
  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate('/login');
    } catch (error) {
      console.error('Logout mein galti:', error);
    }
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-500 text-white shadow-lg fixed top-0 w-full z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* 🔹 Logo Section */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold tracking-wide">SyncSpace</span>
            <span className="hidden sm:inline text-sm text-indigo-100 font-medium">Member Hub</span>
          </Link>

          {/* 🔹 Desktop Menu */}
          <div className="hidden sm:flex sm:space-x-8">

            
          </div>

          {/* 🔹 User Info + Logout */}
          <div className="hidden sm:flex items-center space-x-4">
            <span className="text-sm font-medium">
              👋 Hi, {user?.displayName || user?.name || 'Member'}
            </span>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md text-sm font-semibold transition duration-200 shadow-md"
            >
              Logout
            </button>
          </div>

          {/* 🔹 Mobile Menu Button */}
          <div className="sm:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md focus:outline-none hover:bg-indigo-500 transition"
            >
              <svg
                className="h-6 w-6 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* 🔹 Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="sm:hidden bg-white text-gray-800 border-t border-gray-200 shadow-lg">
          <div className="pt-2 pb-3 space-y-1">
            <Link
              to="/dashboard"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-2 text-base font-medium hover:bg-indigo-100 transition"
            >
              Dashboard
            </Link>
            <Link
              to="/workspaces"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-2 text-base font-medium hover:bg-indigo-100 transition"
            >
              Workspaces
            </Link>
            <Link
              to="/profile"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-2 text-base font-medium hover:bg-indigo-100 transition"
            >
              Profile
            </Link>
          </div>
          <div className="border-t border-gray-200 pt-3 pb-4">
            <div className="px-5 text-base font-medium">
              {user?.displayName || user?.name || 'Member'}
            </div>
            <button
              onClick={() => {
                handleLogout();
                setIsMenuOpen(false);
              }}
              className="block w-full text-left px-5 py-2 mt-2 bg-red-600 hover:bg-red-700 text-white rounded-md font-medium transition"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default MemberNavbar;
