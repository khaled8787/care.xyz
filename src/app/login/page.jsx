"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

// Mock login function using localStorage
export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Basic validation
    if (!email || !password) {
      setError("Please fill all fields!");
      return;
    }

    // Mock authentication (localStorage)
    // You can replace with backend API later
    const mockUser = { email, name: "John Doe" };
    localStorage.setItem("currentUser", JSON.stringify(mockUser));

    // Clear error
    setError("");

    // Redirect to My Bookings page
    router.push("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050B1A] text-white p-4">
      <div className="bg-[#1B1F3B] p-8 rounded-xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center text-white">
          Login
        </h2>
        
        <form onSubmit={handleLogin}>
          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-500 p-3 rounded mb-4 text-sm">
              {error}
            </div>
          )}
          
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 mb-4 rounded bg-[#050B1A] border border-gray-600 focus:border-cyan-500 outline-none transition"
            required
          />
          
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 mb-6 rounded bg-[#050B1A] border border-gray-600 focus:border-cyan-500 outline-none transition"
            required
          />
          
          <button 
            type="submit"
            className="w-full bg-cyan-500 p-3 rounded font-semibold hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg shadow-cyan-500/20"
          >
            Login
          </button>
        </form>

        <div className="mt-6 text-center text-gray-400 text-sm">
          Don't have an account?{" "}
          <Link 
            href="/register" 
            className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
          >
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
}
