"use client";

import React, { useState } from "react";
import Container from "../(Componant)/Container";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import {FaChevronLeft,FaChevronRight} from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";
import image1 from "../../public/1.png"
import image2 from "../../public/hover.png"
import image3 from "../../public/3.png"
import image4 from "../../public/4.png"
import image5 from "../../public/5.png"
import Image from "next/image";


const categories = [
  { id: 1, name: "Fruits & Vegies", items: "(235 Item)", image: image1 },
  { id: 2, name: "Herbal Tea", items: "(235 Item)", image: image2 },
  { id: 3, name: "Juices", items: "(235 Item)", image: image3  },
  { id: 4, name: "Fast Foods", items: "(235 Item)", image: image4 },
  { id: 5, name: "Package Food", items: "(235 Item)", image: image5 },
  { id: 6, name: "Fruits & Vegies", items: "(235 Item)", image: image1 },
  { id: 7, name: "Herbal Tea", items: "(235 Item)", image: image2 },
  { id: 8, name: "Juices", items: "(235 Item)", image: image3  },
  { id: 9, name: "Fast Foods", items: "(235 Item)", image: image4 },
  { id: 10, name: "Package Food", items: "(235 Item)", image: image5 },
];

export const TopCategories = () => {
  const [activeId, setActiveId] = useState(2);

  return (
    <section className="relative">
      <div className="bg-[#5C5E59] pt-16 pb-36 text-center text-white relative">
        <Container>
          <h2 className="text-3xl sm:text-4xl font-bold mb-2">
            Top Categories
          </h2>
          <p className="text-gray-200 text-xs sm:text-sm max-w-md mx-auto">
            Explore our wide range of fresh, organic, and healthy food categories curated for your daily needs.
          </p>
        </Container>
      </div>

      <Container>
        <div className=" absolute w-2/3 mt-0 left-1/2 -translate-1/2 -mt-24 bg-white shadow-lg px-6 sm:px-12 py-10">
          <button
            className="cat-prev-btn absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white text-gray-600 hover:bg-[#80B500] hover:text-white shadow-md flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Previous"
          >
            <FaChevronLeft size={13} />
          </button>

          <button
            className="cat-next-btn absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-[#80B500] text-white hover:bg-[#6d9a00] shadow-md flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Next"
          >
            <FaChevronRight size={13} />
          </button>

          <Swiper
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={2}
            navigation={{
              prevEl: ".cat-prev-btn",
              nextEl: ".cat-next-btn",
            }}
            breakpoints={{
              640: { slidesPerView: 3 },
              768: { slidesPerView: 4 },
              1024: { slidesPerView: 5 },
            }}
          >
            {categories.map((cat) => {
              const isActive = activeId === cat.id;
              return (
                <SwiperSlide key={cat.id}>
                  <div
                    onClick={() => setActiveId(cat.id)}
                    className={`group flex flex-col items-center text-center cursor-pointer pb-4 border-b-2 transition-all duration-300 ${
                      isActive
                        ? "border-[#80B500]"
                        : "border-transparent hover:border-[#80B500]"
                    }`}
                  >
                    {cat.image && (
                        <Image
                        src={cat.image}
                        alt="cat"
                        />
                    )}

                    <h3
                      className={`font-bold text-sm mb-1 transition-colors ${
                        isActive
                          ? "text-[#80B500]"
                          : "text-gray-800 group-hover:text-[#80B500]"
                      }`}
                    >
                      {cat.name}
                    </h3>

                    <span className="text-gray-400 text-[11px]">
                        {cat.items}
                    </span>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </Container>
    </section>
  );
};

export default TopCategories;