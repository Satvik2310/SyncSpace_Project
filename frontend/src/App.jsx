import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "./context/UserContext.jsx";

// Core Pages
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Workspace from "./pages/Workspace.jsx";
import AdminLanding from "./pages/AdminLanding.jsx";
import MemberLanding from "./pages/MemberLanding.jsx";
import MemberInvite from "./pages/MemberInvite.jsx";
import MemberProfileUpdate from "./pages/MemberProfile.jsx";
import AdminCreateWorkspace from "./pages/AdminCreateWorkspace.jsx";
import AdminWorkspaceSettings from "./pages/AdminWorkspaceSettings.jsx";
import AdminWorkspaces from "./pages/AdminWorkspaces.jsx";
import KanbanBoard from "./pages/KanbanBoard.jsx";

// Navbar Pages
import About from "./pages/About.jsx";
import Features from "./pages/Features.jsx";
import Integration from "./pages/Integration.jsx";
import HowItWorks from "./pages/HowItWorks.jsx";
import Roadmap from "./pages/Roadmap.jsx";
import Testimonials from "./pages/Testimonials.jsx";
import FAQ from "./pages/FAQ.jsx";
import Contact from "./pages/Contact.jsx";

// Protected Route Helper
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user } = useContext(UserContext);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user?.role)) return <Navigate to="/" replace />;
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/integration" element={<Integration />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route
          path="/adminlanding"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminLanding />
            </ProtectedRoute>
          }
        />
        <Route
          path="/memberlanding"
          element={
            <ProtectedRoute allowedRoles={["member"]}>
              <MemberLanding />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin", "member"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/workspace/:id"
          element={
            <ProtectedRoute allowedRoles={["admin", "member"]}>
              <Workspace />
            </ProtectedRoute>
          }
        />
        <Route
          path="/member-invite"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <MemberInvite />
            </ProtectedRoute>
          }
        />
        <Route path="/memberprofile" element={<MemberProfileUpdate />} />
        <Route
          path="/admin-create-workspace"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminCreateWorkspace />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-workspace-settings"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminWorkspaceSettings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-workspaces"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminWorkspaces />
            </ProtectedRoute>
          }
        />
        <Route path="/kanbanboard" element={<KanbanBoard />} />

        {/* 404 Fallback */}
        <Route
          path="*"
          element={<h1 className="text-3xl text-center mt-20">404 Page Not Found</h1>}
        />
      </Routes>
    </Router>
  );
}

export default App;
