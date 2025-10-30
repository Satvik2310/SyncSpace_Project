import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <Sidebar />
      <div className="flex-1 p-6 overflow-auto">
        <Navbar />
        <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
        <p>Here you will see all your workspaces and projects.</p>
      </div>
    </div>
  );
}
