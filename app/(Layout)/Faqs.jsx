"use client";
import React, { useState } from "react";
import Container from "../(Componant)/Container";
import juri from "../../public/jhuri.png";
import counter from "../../public/counter.png";
import Image from "next/image";
import { FaPlus, FaMinus } from "react-icons/fa6";

const faqData = [
  {
    id: 1,
    question: "How can I informed that your food tested by lab?",
    answer:
      "Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue sem. Duis elementum tortor eget condimentum tempor. Praesent sollicitudin semper at orci at placerat. Placeat Lorem ipsum dolor sit amet onsectetur tempora.",
  },
  {
    id: 2,
    question: "What are the benefits to paying advance amount ?",
    answer:
      "Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue sem. Duis elementum tortor eget condimentum tempor. Praesent sollicitudin semper at orci at placerat. Placeat Lorem ipsum dolor sit amet onsectetur tempora.",
  },
  {
    id: 3,
    question: "How can I informed that your food tested by lab?",
    answer:
      "Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue sem. Duis elementum tortor eget condimentum tempor. Praesent sollicitudin semper at orci at placerat. Placeat Lorem ipsum dolor sit amet onsectetur tempora.",
  },
  {
    id: 4,
    question: "How can I informed that your food tested by lab?",
    answer:
      "Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue sem. Duis elementum tortor eget condimentum tempor. Praesent sollicitudin semper at orci at placerat. Placeat Lorem ipsum dolor sit amet onsectetur tempora.",
  },
];

const Faqs = () => {
  const [openId, setOpenId] = useState(2);

  const toggleFaq = (id) => {
    setOpenId((prevId) => (prevId === id ? null : id));
  };

  return (
    <section className="py-16">
      <Container className={"max-w-5xl"}>
        {/* Heading */}
        <div className="flex flex-col items-center text-center mt-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#222222] mb-2">
            Some Questions
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm">
            A highly efficient slip-ring scanner for today&apos;s diagnostic
            requirements.
          </p>
        </div>

        {/* FAQ + Image Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-1 items-start px-30 mt-10">
          {/* Left: Accordion */}
            <div className="flex flex-col shadow-xl gap-y-4">
            {faqData.map((item) => {
              const isOpen = openId === item.id;

              return (
                <div key={item.id} className="w-full">
                  <button
                    type="button"
                    onClick={() => toggleFaq(item.id)}
                    className={`w-full flex items-center justify-between px-6 py-4 text-left transition-all duration-300 cursor-pointer ${
                      isOpen
                        ? "bg-[#80B500] text-white"
                        : "bg-white text-[#5C6B73] border border-gray-200 hover:border-[#80B500]"
                    }`}
                  >
                    <span className="text-sm sm:text-base font-medium">
                      {item.question}
                    </span>

                    <span
                      className={`w-5 h-5 flex items-center justify-center text-xs rounded-[2px] shrink-0 ml-4 transition-colors ${
                        isOpen
                          ? "bg-white text-[#80B500]"
                          : "bg-[#80B500] text-white"
                      }`}
                    >
                      {isOpen ? <FaMinus /> : <FaPlus />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 py-5 bg-white text-[#647589] text-xs sm:text-sm leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
            </div>

          {/* Right: Jhuri Image */}
        <div className="flex justify-center items-center">
            <Image
              src={juri}
              alt="juri"
              className="w-full max-w-md h-auto object-contain"
            />
            </div>
        </div>

        <div className="flex justify-center">
            <Image
            src={counter}
            alt="counter"
            className="w-full h-auto object-contain"
            />
        </div>
    </Container>
    </section>
  );
};

export default Faqs;