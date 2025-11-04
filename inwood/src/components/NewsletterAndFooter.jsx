"use client";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaDribbble, FaTwitter } from "react-icons/fa";

export default function NewsletterAndFooter() {
  return (
    <footer className="bg-blue-50">
      {/* Newsletter Section */}
      <section className="flex flex-col md:flex-row justify-between mx-auto ">
        {/* Left Side (Image) */}
        <div className="w-full md:w-1/2 mb-10 md:mb-0">
          <img
            src="/news.png" // replace with your image in public folder
            alt="Newsletter section"
            className="shadow-md w-full h-auto"
          />
        </div>

        {/* Right Side (Form) */}
        <div className="w-full md:w-1/2 bg-teal-50 p-10 rounded-lg flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-teal-900 mb-4">
            Join Our <br /> <span className="text-4xl">Newsletter</span>
          </h2>
          <p className="text-gray-700 mb-6 text">
            Receive exclusive deals, discounts and many offers.
          </p>
          <form className="flex flex-col sm:flex-row items-center gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
            <button
              type="submit"
              className="bg-gray-600 text-white px-6 py-2 rounded-md hover:bg-gray-700 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Footer Section */}
      <div className="border-t border-gray-200"></div>
      <div className="max-w-6xl mx-auto py-10 px-6 grid md:grid-cols-5 gap-8 text-gray-700">
        {/* Logo and Socials */}
        <div>
          <h3 className="text-2xl font-bold text-teal-900 mb-4">INWOOD</h3>
          <div className="flex space-x-4 mb-4 text-teal-900 text-lg">
            <FaFacebookF />
            <FaInstagram />
            <FaLinkedinIn />
            <FaDribbble />
            <FaTwitter />
          </div>
          <p className="font-semibold text-teal-900">Address</p>
          <p>+123 654 987</p>
          <p>877 The Bronx, NY</p>
          <p>14568, USA</p>
        </div>

        {/* My Account */}
        <div>
          <h4 className="font-semibold text-teal-900 mb-3">My Account</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Sign in</a></li>
            <li><a href="#" className="hover:underline">Register</a></li>
            <li><a href="#" className="hover:underline">Order status</a></li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h4 className="font-semibold text-teal-900 mb-3">Help</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Shipping</a></li>
            <li><a href="#" className="hover:underline">Returns</a></li>
            <li><a href="#" className="hover:underline">Sizing</a></li>
          </ul>
        </div>

        {/* Shop */}
        <div>
          <h4 className="font-semibold text-teal-900 mb-3">Shop</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">All Products</a></li>
            <li><a href="#" className="hover:underline">Bedroom</a></li>
            <li><a href="#" className="hover:underline">Dining Room</a></li>
          </ul>
        </div>

        {/* Legal Stuff */}
        <div>
          <h4 className="font-semibold text-teal-900 mb-3">Legal Stuff</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Shipping & Delivery</a></li>
            <li><a href="#" className="hover:underline">Terms & Conditions</a></li>
            <li><a href="#" className="hover:underline">Privacy & Policy</a></li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-200 py-6 text-center text-gray-500 text-sm">
        ©2020 INWOOD. All Rights Reserved
      </div>
    </footer>
  );
}
