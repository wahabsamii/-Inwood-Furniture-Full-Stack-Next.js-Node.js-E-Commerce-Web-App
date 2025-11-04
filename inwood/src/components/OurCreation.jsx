"use client";

import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "swiper/css";

const images = [
  { id: 1, img: "/own1.jpg" },
  { id: 2, img: "/own2.jpg" },
  { id: 3, img: "/own3.jpg" },
  { id: 4, img: "/own3.jpg" },
];

function OurCreation() {
  const swiperRef = useRef(null);

  const goNext = () => swiperRef.current?.slideNext();
  const goPrev = () => swiperRef.current?.slidePrev();

  return (
    <section className="py-20 bg-[#FAF9F7]">
      <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-stretch gap-8">
        
        {/* LEFT PANEL */}
        <div className="bg-[#6f8c83] text-white rounded-2xl flex flex-col justify-center p-10 lg:w-1/3">
          <h2 className="text-4xl font-bold leading-snug mb-4">
            Our <br /> Own Creation
          </h2>
          <p className="text-gray-100 mb-8 text">Designed in our studio</p>

          <div className="flex items-center gap-4">
            <button className="text-sm font-medium underline">More</button>
            <div className="h-[1px] w-8 bg-white opacity-60" />
            <button
              onClick={goPrev}
              className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center"
            >
              <FaArrowLeft />
            </button>
            <button
              onClick={goNext}
              className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center"
            >
              <FaArrowRight />
            </button>
          </div>
        </div>

        {/* RIGHT SWIPER */}
        <div className="lg:w-2/3">
          <Swiper
            spaceBetween={20}
            slidesPerView={3}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            breakpoints={{
              320: { slidesPerView: 1.1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {images.map((item, i) => (
              <SwiperSlide key={i}>
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src={item.img}
                    alt={`Room ${i + 1}`}
                    className="w-full h-[400px] object-cover"
                  />
                  {item.text && (
                    <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white text-gray-800 px-5 py-2 rounded-md text-sm font-medium shadow-md hover:bg-gray-100">
                      {item.text}
                    </button>
                  )}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default OurCreation;
