import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminNavbar from "../components/AdminNavbar.jsx";

const MemberInvite = () => {
  const [members, setMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8000/api/admin/members", {
          headers: { Authorization: `Bearer ${token}` },
        });

        console.log("Fetched members:", res.data);

        setMembers(res.data);
        setFilteredMembers(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to load members");
        setLoading(false);
      }
    };
    fetchMembers();
  }, []);

  // Search
  useEffect(() => {
    const filtered = members.filter(
      (m) =>
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredMembers(filtered);
  }, [searchTerm, members]);

  // Invite
  const handleInvite = async (email) => {
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:8000/api/admin/send-invite",
        { email },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(`Invitation sent to ${email}`);
    } catch (err) {
      console.error(err);
      alert("Failed to send invitation");
    }
  };

  if (loading)
    return <div className="min-h-screen flex justify-center items-center">Loading...</div>;

  if (error)
    return <div className="min-h-screen flex justify-center items-center text-red-500">{error}</div>;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <AdminNavbar />
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-6 text-gray-900">Team / Member Invites</h1>

        <input
          type="text"
          placeholder="Search members by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/2 mb-6 px-4 py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />

        {filteredMembers.length === 0 ? (
          <p className="text-gray-600 text-center">No members found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMembers.map((member) => (
              <div
                key={member._id.toString()}
                className="bg-white p-6 rounded-xl shadow-md border border-gray-200 hover:shadow-lg flex flex-col justify-between"
              >
                <div>
                  <h2 className="text-xl font-bold mb-2">{member.name}</h2>
                  <p className="text-gray-700 mb-4">{member.email}</p>
                </div>
                <button
                  onClick={() => handleInvite(member.email)}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                >
                  Invite
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MemberInvite;
