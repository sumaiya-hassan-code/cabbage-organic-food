"use client";

import React, { useState } from "react";
import Image from "next/image";
import Container from "../(Componant)/Container";
import { FaStar, FaCheck } from "react-icons/fa";

// আপনার public ফোল্ডারে থাকা ছবির নাম এখানে ইমপোর্ট করুন
import oilImg from "../../public/herbal_oil.png";

export const HerbalOilSection = () => {
  const [quantity, setQuantity] = useState(1);

  const handleDecrement = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncrement = () => {
    setQuantity(quantity + 1);
  };

  return (
    <section className="w-full bg-[#F7F5EB] py-16 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
            <div className="flex justify-center lg:justify-end pr-0 lg:pr-8">
            <div className="relative w-[280px] sm:w-[360px] lg:w-[420px] h-auto">
              <Image
                src={oilImg}
                alt="Savon Herbal Oil"
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </div>

          <div className="text-left max-w-lg mx-auto lg:mx-0">
            <p className="text-[#80B500] font-semibold text-xs sm:text-sm mb-1.5">
              Product Preview
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#222222] mb-2">
              Savon Herbal Oil
            </h2>

            <p className="text-[#80B500] font-bold text-base sm:text-lg mb-2">
              $30.00 - $40.00
            </p>

            <div className="flex items-center gap-1 text-xs mb-4">
              <FaStar className="text-[#FFB800]" />
              <FaStar className="text-[#FFB800]" />
              <FaStar className="text-[#FFB800]" />
              <FaStar className="text-gray-300" />
              <FaStar className="text-gray-300" />
            </div>

            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-5">
              Lorem ipsum, or lipsum as it is sometimes known, is dummy text used
              in laying out print, graphic or web designs. The passage is attributed
              to an unknown typesetter in the 15th century who is thought.
            </p>

            <div className="flex flex-wrap items-center gap-5 text-xs text-gray-600 mb-7">
              <span>
                <strong className="text-gray-800">WOO-13</strong>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-[#80B500] text-white inline-flex items-center justify-center text-[9px]">
                  <FaCheck />
                </span>
                In Stock
              </span>
              <span>250gm</span>
            </div>

            <div className="flex items-center gap-4">
              <button className="bg-[#80B500] hover:bg-[#6d9a00] text-white font-bold text-xs uppercase tracking-wider px-7 py-3.5 transition-colors duration-300 cursor-pointer">
                ADD TO CART
              </button>

              <div className="flex items-center border border-gray-300 bg-white h-[42px]">
                <span className="px-4 text-sm font-semibold text-gray-800 select-none">
                  {quantity}
                </span>
                <div className="flex flex-col border-l border-gray-300 h-full">
                  <button
                    onClick={handleIncrement}
                    className="px-2.5 flex-1 text-[10px] leading-none text-gray-600 hover:bg-gray-100 border-b border-gray-300 cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                  <button
                    onClick={handleDecrement}
                    className="px-2.5 flex-1 text-[10px] leading-none text-gray-600 hover:bg-gray-100 cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default HerbalOilSection;