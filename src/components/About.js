import React from "react";
import { LOGO_URL } from "../utils/constants";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-yellow-50 to-pink-50 flex flex-col items-center py-12 px-6">
      {/* Header Section */}
      <div className="text-center mb-10">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-3">
          🍽️ About <span className="text-green-600">TastyTrail</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Your favorite food delivery platform built with love and code ❤️  
          Delivering happiness, one meal at a time.
        </p>
      </div>

      {/* About Content Card */}
      <div className="bg-white shadow-lg rounded-2xl p-10 max-w-4xl text-gray-700 leading-relaxed">
        <img
          src={LOGO_URL}
          alt="TastyTrail Logo"
          className="w-32 mx-auto mb-6 rounded-full shadow-sm"
        />

        <h2 className="text-2xl font-semibold mb-3 text-center">
          Who We Are
        </h2>
        <p className="text-gray-600 mb-6 text-center">
          TastyTrail is a modern web app inspired by Swiggy, designed to make food ordering fast,
          fun, and seamless. We’ve recreated the real-world restaurant browsing
          experience with smooth UI, live menus, and responsive design.
        </p>

        <h2 className="text-2xl font-semibold mb-3 text-center">
          Our Mission
        </h2>
        <p className="text-gray-600 text-center mb-6">
          To bring your favorite meals to your doorstep with just a few clicks.  
          We believe in technology that connects people to joy — and for us, that joy is food. 🍕
        </p>

        <div className="flex flex-col sm:flex-row justify-around items-center mt-8 text-center gap-6">
          <div>
            <h3 className="text-xl font-semibold text-green-700">🚀 Fast Delivery</h3>
            <p className="text-gray-600">We ensure speed without compromise.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-green-700">💡 Smart Experience</h3>
            <p className="text-gray-600">Intuitive design for every foodie.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-green-700">🤝 Trust & Quality</h3>
            <p className="text-gray-600">Because your meal deserves the best.</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <p className="mt-12 text-gray-500 text-sm text-center">
        © {new Date().getFullYear()} <span className="font-semibold text-green-700">TastyTrail</span> —  
        Built by passionate developers for hungry humans 🍔
      </p>
    </div>
  );
};

export default About;
