import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 via-yellow-50 to-pink-50 flex flex-col items-center justify-center px-6 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">
          📞 Contact Us
        </h1>
        <p className="text-gray-600 text-lg max-w-xl mx-auto">
          Have questions, feedback, or just want to say hello?  
          We’d love to hear from you!
        </p>
      </div>

      {/* Contact Info */}
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-3xl">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Side — Info */}
          <div className="flex flex-col justify-center">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Get in Touch
            </h2>
            <p className="text-gray-600 mb-3">
              📱 <span className="font-medium">Phone:</span> +91 12345 65432
            </p>
            <p className="text-gray-600 mb-3">
              ✉️ <span className="font-medium">Email:</span>{" "}
              <a
                href="mailto:support@tastytrail.com"
                className="text-green-600 hover:underline"
              >
                support@tastytrail.com
              </a>
            </p>
            <p className="text-gray-600 mb-3">
              🏢 <span className="font-medium">Address:</span>  
              22B, Connaught Place, New Delhi, India
            </p>
            <p className="text-gray-600 italic mt-4">
              Our support team is available Mon–Fri, 9 AM–7 PM.
            </p>
          </div>

          {/* Right Side — Form */}
          <div>
            <form className="flex flex-col space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-green-400 focus:outline-none"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-green-400 focus:outline-none"
              />
              <textarea
                placeholder="Your Message"
                rows="4"
                className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-green-400 focus:outline-none"
              ></textarea>
              <button
                type="submit"
                className="bg-green-500 text-white py-2 rounded-md font-semibold hover:bg-green-600 transition-transform transform hover:scale-105"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer Message */}
      <p className="mt-10 text-gray-500 text-sm text-center">
        © {new Date().getFullYear()} <span className="font-semibold text-green-700">TastyTrail</span> — All rights reserved.
      </p>
    </div>
  );
};

export default Contact;
