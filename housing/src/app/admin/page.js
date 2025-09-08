"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/navbar";

export default function AdminPage() {
    const router = useRouter();
    const [form, setForm] = useState({
        title: "",
        price: "",
        location: "",
        image: "",
        description: "",
    });
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);

    // 🔒 Check token on mount
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            router.replace("/admin/login");
        } else {
            setLoading(false); // allow rendering form
        }
    }, [router]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("Submitting...");

        try {
            const token = localStorage.getItem("token");
            if (!token) {
                router.replace("/admin/login");
                return;
            }

            const res = await fetch("http://localhost:5050/api/properties", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`, // ✅ include JWT
                },
                body: JSON.stringify(form),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to add property");

            setMessage("✅ Property added successfully!");
            setForm({
                title: "",
                price: "",
                location: "",
                image: "",
                description: "",
            });
        } catch (err) {
            setMessage(`❌ ${err.message}`);
        }
    };

    if (loading) return <p className="text-center mt-10">Checking auth...</p>;

    return (
        <div>
            <div>
                <Navbar/>
            </div>
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
                <div className="max-w-2xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                        {/* Form Header */}
                        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
                            <h1 className="text-2xl font-bold flex items-center">
                                <i className="fas fa-plus-circle mr-3"></i>
                                Add New Property
                            </h1>
                            <p className="text-blue-100 mt-1">Fill in the details below to list a new property</p>
                        </div>

                        {/* Form Content */}
                        <form onSubmit={handleSubmit} className="p-6 space-y-6">
                            {/* Title Field */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                                    <i className="fas fa-heading text-blue-500 mr-2 text-xs"></i>
                                    Property Title
                                </label>
                                <input
                                    type="text"
                                    name="title"
                                    placeholder="e.g., Modern Apartment in Downtown"
                                    value={form.title}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border text-black border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                    required
                                />
                            </div>

                            {/* Price and Location Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Price Field */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                                        <i className="fas fa-tag text-blue-500 mr-2 text-xs"></i>
                                        Price (₹)
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-3 text-gray-500">₹</span>
                                        <input
                                            type="number"
                                            name="price"
                                            placeholder="0.00"
                                            value={form.price}
                                            onChange={handleChange}
                                            className="w-full pl-8 pr-4 py-3 border text-black border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Location Field */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                                        <i className="fas fa-map-marker-alt text-blue-500 mr-2 text-xs"></i>
                                        Location
                                    </label>
                                    <input
                                        type="text"
                                        name="location"
                                        placeholder="e.g., New York, NY"
                                        value={form.location}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border text-black border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Image URL Field */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                                    <i className="fas fa-image text-blue-500 mr-2 text-xs"></i>
                                    Image URL
                                </label>
                                <input
                                    type="url"
                                    name="image"
                                    placeholder="https://example.com/image.jpg"
                                    value={form.image}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 text-black rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                    required
                                />
                            </div>

                            {/* Description Field */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                                    <i className="fas fa-align-left text-blue-500 mr-2 text-xs"></i>
                                    Description
                                </label>
                                <textarea
                                    name="description"
                                    placeholder="Describe the property features, amenities, and surroundings..."
                                    value={form.description}
                                    onChange={handleChange}
                                    rows="5"
                                    className="w-full px-4 py-3 border border-gray-30 text-black rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                    required
                                ></textarea>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-medium py-3 px-4 rounded-lg transition duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg flex items-center justify-center"
                            >
                                <i className="fas fa-plus-circle mr-2"></i>
                                Add Property
                            </button>

                            {/* Message Display */}
                            {message && (
                                <div className={`p-4 rounded-lg text-center ${message.includes('successfully') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    <i className={`mr-2 ${message.includes('successfully') ? 'fas fa-check-circle' : 'fas fa-exclamation-circle'}`}></i>
                                    {message}
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
