export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-50 p-4 flex flex-col space-y-4 border-r">
      <div className="text-xl font-bold mb-6 text-gray-900">Workspaces</div>
      <ul className="space-y-3 text-gray-700">
        <li className="hover:bg-gray-200 p-2 rounded cursor-pointer">Dashboard</li>
        <li className="hover:bg-gray-200 p-2 rounded cursor-pointer">Workspace 1</li>
        <li className="hover:bg-gray-200 p-2 rounded cursor-pointer">Workspace 2</li>
        <li className="hover:bg-gray-200 p-2 rounded cursor-pointer">Chat</li>
        <li className="hover:bg-gray-200 p-2 rounded cursor-pointer">Files</li>
        <li className="hover:bg-gray-200 p-2 rounded cursor-pointer">Settings</li>
      </ul>
    </div>
  );
}
