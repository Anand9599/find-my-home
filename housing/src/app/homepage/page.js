"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "../components/navbar";

export default function HomePage() {
  const [properties, setProperties] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [locations, setLocations] = useState([]);

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    fetch("http://localhost:5050/api/properties")
      .then((res) => res.json())
      .then((data) => {
        setProperties(data);
        setFiltered(data);

        // Extract unique locations for dropdown
        const uniqueLocations = [...new Set(data.map((p) => p.location))];
        setLocations(uniqueLocations);
      })
      .catch(console.error);
  }, []);

  // Filter whenever search or filters change
  useEffect(() => {
    let result = [...properties];

    if (search) {
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(search.toLowerCase()) ||
          p.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (location) {
      result = result.filter((p) => p.location === location);
    }

    if (minPrice) {
      result = result.filter((p) => p.price >= parseInt(minPrice));
    }

    if (maxPrice) {
      result = result.filter((p) => p.price <= parseInt(maxPrice));
    }

    setFiltered(result);
  }, [search, location, minPrice, maxPrice, properties]);

  return (
    // <div className="max-w-6xl mx-auto p-6">
    //   <h1 className="text-3xl font-bold mb-6">Property Listings</h1>

    //   {/* 🔍 Filters Section */}
    //   <div className="bg-white shadow p-4 rounded-lg mb-6 flex flex-wrap gap-4">
    //     {/* Search */}
    //     <input
    //       type="text"
    //       placeholder="Search by title or description..."
    //       value={search}
    //       onChange={(e) => setSearch(e.target.value)}
    //       className="flex-1 border rounded p-2"
    //     />

    //     {/* Location */}
    //     <select
    //       value={location}
    //       onChange={(e) => setLocation(e.target.value)}
    //       className="border rounded p-2"
    //     >
    //       <option value="">All Locations</option>
    //       {locations.map((loc, idx) => (
    //         <option key={idx} value={loc}>
    //           {loc}
    //         </option>
    //       ))}
    //     </select>

    //     {/* Price */}
    //     <input
    //       type="number"
    //       placeholder="Min Price"
    //       value={minPrice}
    //       onChange={(e) => setMinPrice(e.target.value)}
    //       className="w-32 border rounded p-2"
    //     />
    //     <input
    //       type="number"
    //       placeholder="Max Price"
    //       value={maxPrice}
    //       onChange={(e) => setMaxPrice(e.target.value)}
    //       className="w-32 border rounded p-2"
    //     />
    //   </div>

    //   {/* 🔑 Property Cards */}
    //   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    //     {filtered.length > 0 ? (
    //       filtered.map((property) => (
    //         <div
    //           key={property._id}
    //           className="bg-white shadow-md rounded-lg p-4"
    //         >
    //           <img
    //             src={property.image}
    //             alt={property.title}
    //             className="w-full h-48 object-cover rounded-md"
    //           />
    //           <h2 className="text-xl font-semibold mt-2">{property.title}</h2>
    //           <p className="text-gray-600">{property.location}</p>
    //           <p className="text-blue-600 font-bold">
    //             ₹{property.price.toLocaleString()}
    //           </p>
    //           <Link
    //             href={`/marketplace/${property._id}`}
    //             className="mt-2 inline-block bg-blue-500 text-white px-4 py-2 rounded-md"
    //           >
    //             View Details
    //           </Link>
    //         </div>
    //       ))
    //     ) : (
    //       <p className="col-span-3 text-center text-gray-600">
    //         No properties found.
    //       </p>
    //     )}
    //   </div>
    // </div>
    <div>
      <div>
        <Navbar />
      </div>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Find Your Dream Property</h1>
            <p className="text-lg text-gray-600">Browse through our exclusive collection of premium properties</p>
          </div>

          {/* Filters Section */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Search Input */}
              <div className="lg:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Search Properties</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <i className="fas fa-search text-gray-400"></i>
                  </div>
                  <input
                    type="text"
                    placeholder="Search by title or location..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 text-black rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50"
                  />
                </div>
              </div>

              {/* Location Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <i className="fas fa-map-marker-alt text-gray-400"></i>
                  </div>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 text-black  rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 "
                  >
                    <option value="">All Locations</option>
                    {locations.map((loc, idx) => (
                      <option key={idx} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <i className="fas fa-chevron-down text-gray-400"></i>
                  </div>
                </div>
              </div>

              {/* Min Price Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Min Price</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-400">₹</span>
                  </div>
                  <input
                    type="number"
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="block w-full pl-8 pr-3 py-3 border border-gray-300 text-black rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50"
                  />
                </div>
              </div>

              {/* Max Price Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Max Price</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-400">₹</span>
                  </div>
                  <input
                    type="number"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="block w-full pl-8 pr-3 py-3 border border-gray-300 text-black rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Property Cards Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((property) => (
                <div key={property._id} className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      Featured
                    </div>
                  </div>

                  <div className="p-5">
                    <h2 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1">{property.title}</h2>

                    <div className="flex items-center text-gray-600 mb-3">
                      <i className="fas fa-map-marker-alt mr-2 text-blue-500"></i>
                      <span>{property.location}</span>
                    </div>

                    <div className="flex justify-between items-center mb-4">
                      <p className="text-2xl font-bold text-blue-600">
                        ₹{property.price.toLocaleString()}
                      </p>
                      <div className="flex items-center text-yellow-400">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star-half-alt ml-1"></i>
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm line-clamp-3">{property.description}</p>
                    </div>
                    {/* View Details Button */}

                    <Link
                      href={`/marketplace/${property._id}`}
                      className="block w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-center font-semibold py-3 rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-300"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl shadow">
              <i className="fas fa-search text-5xl text-gray-300 mb-4"></i>
              <h3 className="text-2xl font-semibold text-gray-700 mb-2">No properties found</h3>
              <p className="text-gray-500">Try adjusting your search filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
