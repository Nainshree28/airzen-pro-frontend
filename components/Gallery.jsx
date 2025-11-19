"use client";

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export default function Gallery() {
  const images = ["/s1.jpeg", "/s2.jpeg", "/s3.jpg", "/s1.jpeg"];

  return (
    <section className="py-24 bg-[#0B0B0D] text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-4xl font-bold mb-12 text-center">Gallery</h3>

        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop={true}
          spaceBetween={30}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {images.map((src, index) => (
            <SwiperSlide key={index}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="rounded-2xl overflow-hidden shadow-xl bg-[#111]"
              >
                <img
                  src={src}
                  className="w-full h-80 object-cover opacity-90 hover:opacity-100 transition"
                />
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
