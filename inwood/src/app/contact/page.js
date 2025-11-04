"use client";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import NewsletterAndFooter from "@/components/NewsletterAndFooter";

export default function ContactPage() {
  return (
    <>
    <Header />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl p-8 md:p-12 grid md:grid-cols-2 gap-10"
      >
        {/* Left Section - Contact Info */}
        <div className="flex flex-col justify-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Get in Touch</h2>
          <p className="text-gray-600 leading-relaxed">
            We'd love to hear from you! Whether you have a question about features,
            pricing, or anything else, our team is ready to answer all your questions.
          </p>

          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-gray-700">
              <FaPhoneAlt className="text-indigo-600 text-xl" />
              <span>+1 (234) 567-890</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-700">
              <FaEnvelope className="text-indigo-600 text-xl" />
              <span>support@example.com</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-700">
              <FaMapMarkerAlt className="text-indigo-600 text-xl" />
              <span>123 Creative Street, San Francisco, CA</span>
            </div>
          </div>
        </div>

        {/* Right Section - Contact Form */}
        <form className="flex flex-col space-y-5">
          <div>
            <label className="block text-gray-700 font-semibold mb-1">Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1">Message</label>
            <textarea
              rows="4"
              placeholder="Your message..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ></textarea>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-indigo-600 text-white font-semibold rounded-lg py-2 mt-2 hover:bg-indigo-700 transition duration-300"
          >
            Send Message
          </motion.button>
        </form>
      </motion.div>
    </div>
    <NewsletterAndFooter />
    </>
    
  );
}
