"use client"; 

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

export default function SwiperCarousel({ images, descriptions }) {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      navigation
      pagination={{ clickable: true }}
      loop={true}
      autoplay={{ delay: 3000 }}
      speed={2000}
      className="w-full h-[40vh] md:h-[60vh] lg:h-[70vh]"
    >
      {images.map((src, index) => (
        <SwiperSlide key={index}>
          <img
            src={src}
            alt={`Slide ${index + 1}`}
            className="w-full h-full object-contain bg-white"
          />
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-white bg-opacity-25 text-body text-center">
            <h2 className="text-xl font-bold pb-4">{descriptions[index]}</h2>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
