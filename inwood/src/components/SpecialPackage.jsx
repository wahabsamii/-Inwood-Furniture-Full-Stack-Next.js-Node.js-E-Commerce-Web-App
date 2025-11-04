"use client";

import React, { useState } from "react";
import { FaStar, FaCartPlus, FaSearch } from "react-icons/fa";

const products = [
  {
    id: 1,
    title: "Living Room Family Set",
    price: 229.99,
    image: "/im1.jpg",
    desc: "A cozy and elegant living room furniture set perfect for modern interiors.",
  },
  {
    id: 2,
    title: "Living Room Special Set",
    price: 329.99,
    image: "/im2.jpg",
    desc: "Luxurious comfort with premium materials and timeless design aesthetics.",
  },
  {
    id: 3,
    title: "Dining Room Special Set",
    price: 587.99,
    image: "/im3.jpg",
    desc: "Stylish dining setup designed for elegance and functionality.",
  },
];

function SpecialPackage() {
  const [expanded, setExpanded] = useState(false);

  const toggleDescription = () => setExpanded(!expanded);

  return (
    <section className="py-20 bg-[#FAF9F7]">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Special Package
        </h2>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Main Product Image */}
          <div>
            <div className="rounded-xl overflow-hidden shadow-sm">
              <img
                src="/im1.jpg"
                alt="Larkin Wood Full Set"
                className="w-full h-[400px] object-cover"
              />
            </div>

            <div className="mt-6">
              <h3 className="text-2xl font-semibold text-gray-800">
                Larkin Wood Full Set
              </h3>

              {/* Stars */}
              <div className="flex mt-2 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              <p className="mt-2 font-bold text-green-800 text-xl">
                $729.99
              </p>
            </div>
          </div>

          {/* Right: Description and related products */}
          <div>

            {/* Related Products */}
            <div className="space-y-4 overflow-y-auto pr-2">
              {products.map((item, index) => (
                <div
                  key={item.id}
                  className={`flex items-center justify-between rounded-xl p-4 shadow-sm border transition ${
                    index === 0
                      ? "bg-[#d9f2ef] border-[#b8e5de]"
                      : "bg-white hover:bg-gray-50"
                  }`}
                >
                  {/* Image + Info */}
                  <div className="flex items-center gap-6">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-24 h-20 rounded-lg object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        {item.title}
                      </h4>
                      <div className="flex text-yellow-400 text-sm mt-1">
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} />
                        ))}
                      </div>
                      <p className="text-gray-500 text-sm mt-1 line-clamp-2 text">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {/* Price + Icon */}
                  <div className="text-right">
                    <p className="font-semibold text-gray-800">
                      ${item.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SpecialPackage;
