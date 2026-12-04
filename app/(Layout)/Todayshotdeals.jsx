"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "../(Componant)/Container";

import honeyImg from "../../public/ggg.png"; 

export const HotDealBanner = () => {

const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 42,
    seconds: 59,
});

useEffect(() => {
    const timer = setInterval(() => {
    setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
            seconds -= 1;
        } else {
            if (minutes > 0) {
            minutes -= 1;
            seconds = 59;
            } else {
            if (hours > 0) {
              hours -= 1;
              minutes = 59;
              seconds = 59;
            } else {
              if (days > 0) {
                days -= 1;
                hours = 23;
                minutes = 59;
                seconds = 59;
              } else {
                clearInterval(timer);
              }
            }
          }
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num) => String(num).padStart(2, "0");

  return (
    <section className="w-full bg-[#F7F5EB] py-16 lg:py-24 my-10">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
          
          <div className="flex justify-center lg:justify-end pr-0 lg:pr-10">
            <div className="relative w-[300px] sm:w-[380px] lg:w-[440px] h-auto">
              <Image
                src={honeyImg}
                alt="Original Stock Honey Combo Package"
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </div>

          <div className="text-center lg:text-left">
            <p className="text-[#80B500] font-semibold text-sm sm:text-base mb-2">
              Todays Hot Deals
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#222222] leading-tight mb-4">
              Original Stock Honey <br className="hidden sm:block" />
              Combo Package
            </h2>

            <p className="text-gray-500 text-sm sm:text-base max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed">
              Cur tantas regiones barbarorum obiit, tot maria transmisit
              summo bono fruitur id est voluptate barbarorum
            </p>

            <div className="flex items-center justify-center lg:justify-start gap-4 sm:gap-5 mb-9">
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white shadow-sm flex items-center justify-center text-lg sm:text-xl font-bold text-gray-800">
                  {formatNumber(timeLeft.days)}
                </div>
                <span className="text-xs sm:text-sm text-gray-600 font-medium mt-2">
                  Days
                </span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white shadow-sm flex items-center justify-center text-lg sm:text-xl font-bold text-gray-800">
                  {formatNumber(timeLeft.hours)}
                </div>
                <span className="text-xs sm:text-sm text-gray-600 font-medium mt-2">
                  Hours
                </span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#80B500] shadow-md flex items-center justify-center text-lg sm:text-xl font-bold text-white">
                  {formatNumber(timeLeft.minutes)}
                </div>
                <span className="text-xs sm:text-sm text-gray-600 font-medium mt-2">
                  Minutes
                </span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white shadow-sm flex items-center justify-center text-lg sm:text-xl font-bold text-gray-800">
                  {formatNumber(timeLeft.seconds)}
                </div>
                <span className="text-xs sm:text-sm text-gray-600 font-medium mt-2">
                  Seconds
                </span>
              </div>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-6">
              <Link
                href="/shop"
                className="bg-[#80B500] hover:bg-[#6d9a00] text-white font-semibold text-sm sm:text-base px-8 py-3.5 transition-colors duration-300"
              >
                Shop Now
              </Link>

              <Link
                href="/deals"
                className="text-[#80B500] hover:text-[#6d9a00] font-semibold text-sm sm:text-base underline underline-offset-4 transition-colors duration-300"
              >
                Deal of The Day
              </Link>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default HotDealBanner;