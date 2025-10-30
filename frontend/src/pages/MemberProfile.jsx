import React, { useState, useEffect, useContext } from "react";
import { UserContext } from "../context/UserContext.jsx";
import axios from "axios";

export default function MemberProfileUpdate() {
  const { user, token, loginUser } = useContext(UserContext);

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    gender: "",
    dob: "",
    country: "",
    state: "",
    city: "",
    bio: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        mobile: user.mobile || "",
        gender: user.gender || "",
        dob: user.dob ? new Date(user.dob).toISOString().split("T")[0] : "",
        country: user.country || "",
        state: user.state || "",
        city: user.city || "",
        bio: user.bio || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(
        "http://localhost:8000/api/auth/profile",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      loginUser(res.data.user, token);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update profile");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-indigo-100 to-white py-10">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-3xl shadow-xl border border-gray-200">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-8">
          Your Profile
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 transition"
            required
          />

          {/* Mobile */}
          <input
            type="text"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            placeholder="Mobile Number"
            className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 transition"
          />

          {/* Gender */}
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 transition"
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>

          {/* DOB */}
          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 transition"
          />

          {/* Location */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              placeholder="Country"
              className="p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 transition"
            />
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              placeholder="State"
              className="p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 transition"
            />
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="City"
              className="p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 transition"
            />
          </div>

          {/* Bio */}
          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            placeholder="Short Bio"
            rows={4}
            className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 transition"
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white p-4 rounded-xl font-semibold text-lg hover:bg-indigo-700 transition transform hover:scale-105"
          >
            Update Profile
          </button>
        </form>
      </div>
    </div>
  );
}
