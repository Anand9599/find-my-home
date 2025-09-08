"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/app/components/navbar";

export default function AdminLogin() {
    const router = useRouter();
    const [form, setForm] = useState({ email: "", password: "" });
    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("Logging in...");

        try {
            const res = await fetch("http://localhost:5050/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Login failed");

            // Save token in localStorage
            localStorage.setItem("token", data.token);
            setMessage("✅ Login successful!");
            router.push("/admin");
        } catch (err) {
            setMessage(`❌ ${err.message}`);
        }
    };

    return (
        <div>
            <div>
                <Navbar/>
            </div>
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full space-y-8">
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                        {/* Form Header */}
                        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white text-center">
                            <div className="flex justify-center mb-4">
                                <div className="bg-white bg-opacity-20 p-4 rounded-full">
                                    <i className="fas fa-lock text-2xl"></i>
                                </div>
                            </div>
                            <h1 className="text-2xl font-bold">Admin Portal</h1>
                            <p className="text-blue-100 mt-2">Sign in to access the dashboard</p>
                        </div>

                        {/* Form Content */}
                        <form onSubmit={handleSubmit} className="p-8 space-y-6">
                            {/* Email Field */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                                    <i className="fas fa-envelope text-blue-500 mr-2 text-xs"></i>
                                    Email Address
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <i className="fas fa-envelope text-gray-400"></i>
                                    </div>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="admin@example.com"
                                        value={form.email}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 text-black rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Password Field */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                                    <i className="fas fa-key text-blue-500 mr-2 text-xs"></i>
                                    Password
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <i className="fas fa-lock text-gray-400"></i>
                                    </div>
                                    <input
                                        type="password"
                                        name="password"
                                        placeholder="Enter your password"
                                        value={form.password}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 text-black rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Remember Me & Forgot Password */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input
                                        id="remember-me"
                                        name="remember-me"
                                        type="checkbox"
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                    />
                                    <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                                        Remember me
                                    </label>
                                </div>

                                <div className="text-sm">
                                    <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
                                        Forgot password?
                                    </a>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-medium py-3 px-4 rounded-lg transition duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg flex items-center justify-center"
                            >
                                <i className="fas fa-sign-in-alt mr-2"></i>
                                Sign In
                            </button>

                            {/* Message Display */}
                            {message && (
                                <div className={`p-3 rounded-lg text-center ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    <i className={`mr-2 ${message.includes('success') ? 'fas fa-check-circle' : 'fas fa-exclamation-circle'}`}></i>
                                    {message}
                                </div>
                            )}
                        </form>
                    </div>

                    {/* Footer Note */}
                    <div className="text-center text-sm text-gray-600">
                        <p>Restricted access. For authorized personnel only.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
