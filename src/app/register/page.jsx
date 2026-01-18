"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    nid: "",
    name: "",
    email: "",
    contact: "",
    password: "",
  });
  const [error, setError] = useState("");

  // Password validation function
  const validatePassword = (password) =>
    /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(password);

  const handleRegister = (e) => {
    e.preventDefault();

    // Check all fields filled
    if (!form.nid || !form.name || !form.email || !form.contact || !form.password) {
      setError("Please fill all fields!");
      return;
    }

    // Password validation
    if (!validatePassword(form.password)) {
      setError("Password must be at least 6 chars with 1 uppercase & 1 lowercase");
      return;
    }

    // Save user to localStorage (mock registration)
    const user = {
      nid: form.nid,
      name: form.name,
      email: form.email,
      contact: form.contact,
    };
    localStorage.setItem("currentUser", JSON.stringify(user));

    // Clear error
    setError("");

    // Redirect to booking page or homepage
    // Optionally: pass service_id if coming from a service page
    router.push("/"); // Homepage
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050B1A] text-white p-4">
      <form
        onSubmit={handleRegister}
        className="bg-[#1B1F3B] p-8 rounded-2xl shadow-2xl w-full max-w-md"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">Register</h2>

        {error && (
          <p className="bg-red-500/10 border border-red-500 text-red-500 p-3 rounded mb-4 text-sm">
            {error}
          </p>
        )}

        <input
          type="text"
          placeholder="NID Number"
          value={form.nid}
          onChange={(e) => setForm({ ...form, nid: e.target.value })}
          className="w-full p-3 mb-4 rounded bg-[#050B1A] border border-gray-600"
          required
        />

        <input
          type="text"
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full p-3 mb-4 rounded bg-[#050B1A] border border-gray-600"
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full p-3 mb-4 rounded bg-[#050B1A] border border-gray-600"
          required
        />

        <input
          type="text"
          placeholder="Contact Number"
          value={form.contact}
          onChange={(e) => setForm({ ...form, contact: e.target.value })}
          className="w-full p-3 mb-4 rounded bg-[#050B1A] border border-gray-600"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full p-3 mb-6 rounded bg-[#050B1A] border border-gray-600"
          required
        />

        <button
          type="submit"
          className="w-full bg-cyan-500 p-3 rounded-xl font-semibold hover:scale-105 transition-all duration-200 shadow-lg shadow-cyan-500/20"
        >
          Register
        </button>

        <div className="mt-6 text-center text-gray-400 text-sm">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
          >
            Login here
          </Link>
        </div>
      </form>
    </div>
  );
}
