import React, { createContext, useState, useEffect } from "react";

export const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [token, setToken] = useState(localStorage.getItem("token") || null);

  // ✅ Always fetch latest user info from backend on load or login
  useEffect(() => {
    const fetchUser = async () => {
      if (token) {
        try {
          const res = await fetch("http://localhost:8000/api/auth/me", {
            headers: { Authorization: `Bearer ${token}` },
          });
          const data = await res.json();
          if (data.user) {
            setUser(data.user);
            localStorage.setItem("user", JSON.stringify(data.user));
          }
        } catch (err) {
          console.error("❌ Failed to fetch user:", err);
        }
      }
    };
    fetchUser();
  }, [token]);

  // ✅ loginUser now always syncs backend user data too
  const loginUser = async (userData, userToken) => {
  setToken(userToken);
  localStorage.setItem("token", userToken);

  try {
    const res = await fetch("http://localhost:8000/api/auth/me", {
      headers: { Authorization: `Bearer ${userToken}` },
    });
    const data = await res.json();
    console.log("🧩 /me response:", data); // 👈 Add this

    const finalUser = data.user || userData;
     console.log("✅ Final User:", finalUser); // 👈 Add this

    // ✅ store full user and username
    setUser(finalUser);
    localStorage.setItem("user", JSON.stringify(finalUser));
    localStorage.setItem("username", finalUser.name || finalUser.email || "Guest");

  } catch (err) {
    // fallback if /me fails
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("username", userData.name || userData.email || "Guest");
  }
};


  const logoutUser = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <UserContext.Provider
      value={{
        user,
        token,
        loginUser,
        logoutUser,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
