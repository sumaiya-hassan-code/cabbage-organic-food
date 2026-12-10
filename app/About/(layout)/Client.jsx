"use client";
import React, { useState } from "react";
import Image from "next/image";
import Container from "../../(Componant)/Container";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Lurch Schpellchek",
    role: "UI / UX Designer",
    review:
      "What a load of rubbish bits and bobs pear shaped owt to do with me bubble and squeak jolly good morish tinkety tonk old fruit, car boot my good sir buggered plastered cheeky David, haggle young delinquent say so I said bite your arm off easy peasy. Skive off it's all gone to pot buggered.",
    image: null,
  },
  {
    id: 2,
    name: "John Abraham",
    role: "Organic Farmer",
    review:
      "Fresh, chemical-free vegetables and fruits delivered right to our doorstep. The quality and taste remind me of homegrown produce from the countryside. Truly reliable service for healthy living.",
    image: null,
  },
  {
    id: 3,
    name: "Sarah Jenkins",
    role: "Nutritionist",
    review:
      "I always recommend Cabbage Organic Food to my clients. Their commitment to sustainable sourcing and farm-fresh standards makes healthy eating effortless and enjoyable every day.",
    image: null,
  },
];

const ClientTestimonial = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const current = testimonials[currentIndex];

  return (
    <section className="w-full bg-[#F6F3E8] py-16 md:py-24">
      <Container>
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#222222] mb-2">
            Client Testimonial
          </h2>
          <p className="text-xs sm:text-sm text-[#647589] max-w-md">
            A highly efficient slip-ring scanner for today&apos;s diagnostic
            requirements.
          </p>
        </div>

        {/* Slider Wrapper */}
        <div className="relative max-w-4xl mx-auto flex items-center justify-center">
          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="hidden sm:flex w-11 h-11 rounded-full border border-[#80B500]/40 bg-white text-[#80B500] hover:bg-[#80B500] hover:text-white items-center justify-center transition-colors duration-300 shadow-xs shrink-0 cursor-pointer z-20"
          >
            <FaArrowLeft className="text-xs" />
          </button>

          {/* Stacked Card Container */}
          <div className="relative w-full max-w-2xl mx-4 sm:mx-8">
            {/* Back Layered Card Effect (Left & Right peeking edges) */}
            <div className="hidden sm:block absolute inset-y-4 -inset-x-4 bg-white/70 rounded-xs shadow-sm z-0" />

            {/* Main Foreground White Card */}
            <div className="relative z-10 bg-white px-6 sm:px-14 py-10 sm:py-12 rounded-xs shadow-md flex flex-col items-center text-center">
              {/* Client Avatar */}
              <div className="w-16 h-16 rounded-full bg-[#D1D5DB] overflow-hidden relative mb-4 flex items-center justify-center">
                {current.image && (
                  <Image
                    src={current.image}
                    alt={current.name}
                    fill
                    className="object-cover"
                  />
                )}
              </div>

              {/* Client Name & Role */}
              <h3 className="text-base sm:text-lg font-bold text-[#222222]">
                {current.name}
              </h3>
              <span className="text-xs font-medium text-[#80B500] mt-0.5 mb-5">
                {current.role}
              </span>

              {/* Review Text */}
              <p className="text-xs sm:text-sm text-[#647589] leading-relaxed max-w-xl mb-7">
                {current.review}
              </p>

              {/* Pagination Dots */}
              <div className="flex items-center justify-center gap-2">
                {testimonials.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Go to testimonial ${index + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      currentIndex === index
                        ? "w-2 bg-[#80B500]"
                        : "w-2 bg-gray-300 hover:bg-[#80B500]/50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="hidden sm:flex w-11 h-11 rounded-full bg-[#80B500] hover:bg-[#0A472E] text-white items-center justify-center transition-colors duration-300 shadow-sm shrink-0 cursor-pointer z-20"
          >
            <FaArrowRight className="text-xs" />
          </button>
        </div>

        {/* Mobile Arrow Buttons */}
        <div className="flex sm:hidden items-center justify-center gap-4 mt-6">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-full border border-[#80B500]/40 bg-white text-[#80B500] flex items-center justify-center cursor-pointer"
          >
            <FaArrowLeft className="text-xs" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-full bg-[#80B500] text-white flex items-center justify-center cursor-pointer"
          >
            <FaArrowRight className="text-xs" />
          </button>
        </div>
      </Container>
    </section>
  );
};

export default ClientTestimonial;