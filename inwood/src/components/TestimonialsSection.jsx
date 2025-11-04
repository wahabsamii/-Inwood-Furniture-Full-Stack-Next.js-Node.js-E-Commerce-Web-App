"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import { FaQuoteLeft, FaArrowRight, FaArrowLeft } from "react-icons/fa";

export default function TestimonialsSection() {
  const testimonials = [
    {
      image: "/test1.jpg", // replace with your actual image
      name: "Leona Paul",
      role: "CEO of Floatcom",
      text: `“My experience with Mark is a complete success, from customer service, wide range of products, clean store, purchasing experience, the newsletter. Thank you.”`,
    },
    {
      image: "/test3.jpg",
      name: "John Carter",
      role: "Founder of BrightTech",
      text: `“Absolutely wonderful experience! Smooth communication, great service, and top-notch quality. I highly recommend them.”`,
    },
    {
      image: "/test2.jpg",
      name: "Sophia Lee",
      role: "Marketing Manager at Nova",
      text: `“The entire process was seamless. The team was friendly, helpful, and quick to respond. Excellent overall.”`,
    },
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-teal-900 mb-2">Testimonials</h2>
        <p className="text-gray-700 mb-12 text">Over 15,000 happy customers.</p>

        <Swiper
          modules={[Navigation]}
          navigation={{
            nextEl: ".swiper-next",
            prevEl: ".swiper-prev",
          }}
          loop={true}
          className="relative"
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-left">
                <div className="relative w-64 h-64 flex-shrink-0">
                  <FaQuoteLeft className="absolute text-8xl text-blue-100 top-[-40px] left-[-40px]" />
                  <img
                    src={item.image}
                    alt={item.name}
                    className="rounded-xl object-cover w-full h-full shadow"
                  />
                </div>

                <div className="max-w-xl">
                  <p className="text-teal-900 text-lg mb-6 text leading-relaxed">
                    {item.text}
                  </p>
                  <h4 className="font-semibold text-teal-900">{item.name}</h4>
                  <p className="text-gray-500 text-sm text">{item.role}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation buttons */}
        <div className="flex justify-center gap-4 mt-10">
          <button className="swiper-prev bg-blue-100 p-3 rounded-full hover:bg-blue-200 transition">
            <FaArrowLeft className="text-teal-800" />
          </button>
          <button className="swiper-next bg-pink-100 p-3 rounded-full hover:bg-pink-200 transition">
            <FaArrowRight className="text-teal-800" />
          </button>
        </div>

        <div className="mt-10 border-t border-teal-900 w-3/4 mx-auto"></div>

        <div className="text-right mt-4">
          <a
            href="#"
            className="text-teal-900 font-medium flex items-center justify-end gap-2 hover:underline"
          >
            See all review <FaArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
