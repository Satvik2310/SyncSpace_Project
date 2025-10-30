import { useState, useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserContext } from "../context/UserContext";

const LOGIN_URL = "http://localhost:8000/api/auth/login";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { loginUser } = useContext(UserContext);

  // --- OAuth token handling ---
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const role = params.get("role");

    if (token && role) {
      loginUser({ role }, token);
      if (role === "admin") navigate("/adminlanding");
      else navigate("/memberlanding");
    }

    const oauthError = params.get("error");
    if (oauthError) setError("OAuth login failed. Try again.");
  }, [loginUser, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await axios.post(LOGIN_URL, { email, password });
      const { user, token } = response.data;

      // ✅ Now loginUser also refetches fresh user data from backend
      await loginUser(user, token);

      if (user.role === "admin") navigate("/adminlanding");
      else navigate("/memberlanding");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed.");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-2xl border border-gray-200">
        <h2 className="text-4xl font-bold mb-6 text-center text-gray-900">
          Welcome Back!
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Login to access your{" "}
          <span className="font-semibold text-blue-600">SyncSpace</span> workspace.
        </p>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          {error && (
            <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-center font-medium">
              {error}
            </div>
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            required
          />
          <button
            type="submit"
            className="bg-blue-600 text-white p-4 rounded-lg font-semibold hover:bg-blue-700 transition transform hover:scale-105"
          >
            Login
          </button>
        </form>

        <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
          <button className="hover:text-gray-700">Forgot Password?</button>
          <Link
            to="/register"
            className="text-blue-600 hover:underline font-semibold"
          >
            Create Account
          </Link>
        </div>

        <div className="flex items-center my-6">
          <div className="flex-grow h-px bg-gray-300"></div>
          <span className="px-3 text-gray-400">or</span>
          <div className="flex-grow h-px bg-gray-300"></div>
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={() =>
              (window.location.href = "http://localhost:8000/api/auth/google")
            }
            className="flex items-center justify-center gap-2 border border-gray-300 rounded-lg p-3 hover:bg-gray-100 transition"
          >
            <img
              src="https://img.icons8.com/color/24/google-logo.png"
              alt="Google"
            />{" "}
            Login with Google
          </button>

          <button
            onClick={() =>
              (window.location.href = "http://localhost:8000/api/auth/github")
            }
            className="flex items-center justify-center gap-2 border border-gray-300 rounded-lg p-3 hover:bg-gray-100 transition"
          >
            <img
              src="https://img.icons8.com/color/24/github--v1.png"
              alt="GitHub"
            />{" "}
            Login with GitHub
          </button>
        </div>
      </div>
    </div>
  );
}
