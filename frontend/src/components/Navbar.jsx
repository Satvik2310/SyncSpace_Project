import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="h-16 bg-white flex items-center justify-between px-6 border-b shadow-sm">
      {/* Logo */}
      <h1 className="text-xl font-bold text-gray-900">SyncSpace</h1>

      {/* Navigation Tabs */}
      <nav className="flex items-center gap-6 text-gray-700 font-medium">
        <Link to="/" className="hover:text-gray-900 transition-colors">Home</Link>
        <Link to="/about" className="hover:text-gray-900 transition-colors">About Us</Link>
        <Link to="/features" className="hover:text-gray-900 transition-colors">Features</Link>
        <Link to="/integration" className="hover:text-gray-900 transition-colors">Integration</Link>
        <Link to="/how-it-works" className="hover:text-gray-900 transition-colors">How It Works</Link>
        <Link to="/roadmap" className="hover:text-gray-900 transition-colors">Roadmap</Link>
        <Link to="/testimonials" className="hover:text-gray-900 transition-colors">Testimonials</Link>
        <Link to="/faq" className="hover:text-gray-900 transition-colors">FAQ</Link>
        <Link to="/contact" className="hover:text-gray-900 transition-colors">Contact</Link>
        <Link to="/login" className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">Login</Link>
        <Link to="/register" className="border border-blue-500 text-blue-500 px-4 py-2 rounded-lg hover:bg-blue-100 transition-colors">Register</Link>
      </nav>
    </div>
  );
}
