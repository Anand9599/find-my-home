"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from 'next/link';

export default function PropertyDetails() {
  const { id } = useParams();   // get id from URL
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetch(`http://localhost:5050/api/properties/${id}`)   // ✅ hits backend via proxy
      .then((res) => res.json())
      .then((data) => {
        setProperty(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching property:", err);
        setLoading(false);
      });
  }, [id]);

    if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">Property not found</h1>
          <Link href="/marketplace" className="text-blue-500 hover:underline mt-4 inline-block">
            Back to Marketplace
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex mb-6" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2">
            <li>
              <Link href="/" className="text-gray-400 hover:text-gray-500">
                <i className="fas fa-home"></i>
              </Link>
            </li>
            <li>
              <span className="mx-2 text-gray-400">/</span>
            </li>
            <li>
              <Link href="/" className="text-gray-400 hover:text-gray-500">
                Marketplace
              </Link>
            </li>
            <li>
              <span className="mx-2 text-gray-400">/</span>
            </li>
            <li className="text-gray-800 font-medium truncate">{property.title}</li>
          </ol>
        </nav>

        {/* Property Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="md:col-span-1">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>

        {/* Property Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{property.title}</h1>
                  <div className="flex items-center mt-2">
                    <i className="fas fa-map-marker-alt text-gray-500 mr-2"></i>
                    <p className="text-gray-600">{property.location}</p>
                  </div>
                </div>
                <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
                  {property.status}
                </span>
              </div>

              <div className="mt-6 border-t border-gray-200 pt-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Description</h2>
                <p className="text-gray-700 leading-relaxed">{property.description}</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-6">
              <div className="mb-6">
                <p className="text-3xl font-bold text-blue-600">₹{property.price.toLocaleString()}</p>
                <p className="text-gray-500 mt-1">Asking Price</p>
              </div>

              <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-gray-200">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">{property.bedrooms}</div>
                  <div className="text-sm text-gray-500">3 Bedrooms</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">{property.bathrooms}</div>
                  <div className="text-sm text-gray-500">2 Bathrooms</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">{property.area} sqft</div>
                  <div className="text-sm text-gray-500">1200 Area</div>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-xl transition duration-300 flex items-center justify-center">
                  <i className="fas fa-phone-alt mr-2"></i>
                  Contact Agent
                </button>
                <button className="w-full border border-blue-600 text-blue-600 hover:bg-blue-50 font-medium py-3 px-4 rounded-xl transition duration-300 flex items-center justify-center">
                  <i className="far fa-heart mr-2"></i>
                  Save Property
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Back to Marketplace Button */}
        <div className="mt-8">
          <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-800">
            <i className="fas fa-arrow-left mr-2"></i>
            Back to Marketplace
          </Link>
        </div>
      </div>
    </div>
  );

}
