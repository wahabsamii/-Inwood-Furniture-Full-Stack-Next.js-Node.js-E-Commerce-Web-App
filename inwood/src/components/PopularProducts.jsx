"use client";

import React, { useRef, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { useCart } from "@/context/CartContext";
import axios from "axios";
import { toast } from "react-toastify";
import { BACKEND } from "@/app/config";
import Link from "next/link";


function PopularProducts() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);

  // ✅ Fetch products from backend
  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${BACKEND}/api/product/all`);
      setProducts(res.data.products || []);
    } catch (error) {
      toast.error("Failed to load products");
      console.error("Product fetch error:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <section className="py-16 bg-[#FAF9F7] relative">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-16 md:mb-12 text">
          Popular Products
        </h2>

        {/* Custom Navigation */}
        <div className="absolute right-6 md:right-10 top-28 md:top-20 flex space-x-3 z-10">
          <button
            ref={prevRef}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition"
          >
            <FaArrowLeft className="text-gray-700" />
          </button>
          <button
            ref={nextRef}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition"
          >
            <FaArrowRight className="text-gray-700" />
          </button>
        </div>

        <Swiper
          modules={[Navigation]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
          onInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.init();
            swiper.navigation.update();
          }}
          className="pb-12"
        >
          {products.length > 0 ? (
            products.map((item) => (
              <SwiperSlide key={item._id}>
                <div
                  className={`bg-white p-6 rounded-xl flex flex-col items-center justify-center transition-all hover:shadow-lg`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-48 h-48 object-contain mb-6"
                  />
                  <h3 className="font-semibold text-lg text-gray-800 text">
                    {item.name}
                  </h3>
                  <p className="text-gray-500 text-sm text">
                    {item.desc || "High-quality furniture piece"}
                  </p>
                  <span className="font-bold text-gray-800 mt-2 text">
                    ${item.price}
                  </span>
                  <div>
                    <button
                      onClick={() => addToCart(item)}
                      className="mt-3 px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 transition text"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))
          ) : (
            <p className="text-gray-500 text-sm text mt-10">
              No products found.
            </p>
          )}
        </Swiper>

       <Link href={'/products'}> <button className="mt-6 px-6 py-3 bg-gray-800 text-white rounded-md hover:bg-gray-700 transition inline-flex items-center gap-2 text">
          Explore all items <FaArrowRight />
        </button></Link>
      </div>
    </section>
  );
}

export default PopularProducts;
