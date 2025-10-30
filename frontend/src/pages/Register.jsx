import { useState, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserContext } from "../context/UserContext";

const REGISTER_URL = "http://localhost:8000/api/auth/register"; 

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("member");
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { loginUser } = useContext(UserContext);

  // --- OAuth token handling (same as Login) ---
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const roleParam = params.get("role");

    if (token && roleParam) {
      loginUser({ role: roleParam }, token);
      if (roleParam === "admin") navigate("/adminlanding");
      else navigate("/memberlanding");
    }

    const oauthError = params.get("error");
    if (oauthError) setError("OAuth signup failed. Try again.");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      await axios.post(REGISTER_URL, { name, email, password, role });
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-2xl border border-gray-200">
        <h2 className="text-4xl font-bold mb-2 text-center text-gray-900">Create Account</h2>
        <p className="text-center text-gray-600 mb-8">
          Join <span className="font-semibold text-blue-600">SyncSpace</span> and start collaborating.
        </p>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          {error && (
            <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-center font-medium">
              {error}
            </div>
          )}

          <input type="text" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} className="p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition" required />
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition" required />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition" required />

          <div className="flex flex-col gap-2 justify-center mt-2 text-center">
            <div className="flex gap-4 justify-center">
              <label className={`cursor-pointer px-4 py-2 rounded-lg border transition ${role === "admin" ? "bg-blue-600 text-white border-blue-600" : "border-gray-300 text-gray-700 hover:bg-gray-100"}`}>
                <input type="radio" name="role" value="admin" className="hidden" checked={role === "admin"} onChange={() => setRole("admin")} /> Admin
              </label>
              <label className={`cursor-pointer px-4 py-2 rounded-lg border transition ${role === "member" ? "bg-blue-600 text-white border-blue-600" : "border-gray-300 text-gray-700 hover:bg-gray-100"}`}>
                <input type="radio" name="role" value="member" className="hidden" checked={role === "member"} onChange={() => setRole("member")} /> Member
              </label>
            </div>
          </div>

          <button type="submit" className="bg-blue-600 text-white p-4 rounded-lg font-semibold hover:bg-blue-700 transition transform hover:scale-105">Register</button>
        </form>

        <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
          <Link to="/login" className="text-blue-600 hover:underline font-semibold">Already have an account?</Link>
        </div>

        <div className="flex items-center my-6">
          <div className="flex-grow h-px bg-gray-300"></div>
          <span className="px-3 text-gray-400">or</span>
          <div className="flex-grow h-px bg-gray-300"></div>
        </div>

        <div className="flex flex-col gap-3">
          <button onClick={() => window.location.href="http://localhost:8000/api/auth/google"} className="flex items-center justify-center gap-2 border border-gray-300 rounded-lg p-3 hover:bg-gray-100 transition">
            <img src="https://img.icons8.com/color/24/google-logo.png" alt="Google" /> Sign up with Google
          </button>
          <button onClick={() => window.location.href="http://localhost:8000/api/auth/github"} className="flex items-center justify-center gap-2 border border-gray-300 rounded-lg p-3 hover:bg-gray-100 transition">
            <img src="https://img.icons8.com/color/24/github--v1.png" alt="GitHub" /> Sign up with GitHub
          </button>
        </div>
      </div>
    </div>
  );
}
