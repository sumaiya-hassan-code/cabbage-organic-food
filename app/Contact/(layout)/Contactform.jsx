"use client";
import React, { useState } from "react";
import Container from "../../(Componant)/Container";
import icon from "../../../public/call.png";
import icon2 from "../../../public/mail.png";
import icon3 from "../../../public/location.png";
import Image from "next/image";
import { IoMdContact } from "react-icons/io";
import { CiMail } from "react-icons/ci";
import { FaPhoneAlt, FaChevronDown, FaCommentDots, FaArrowRight } from "react-icons/fa";

export const Contactform = () => {
  const [selectedProduct, setSelectedProduct] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedProduct || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-white py-10 px-4 sm:py-14 sm:px-6 lg:p-20">
      <Container>
        <div className="bg-white rounded-md shadow-2xl p-5 sm:p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          {/* Left Side: Contact Info */}
          <div className="w-full">
            <p className="text-2xl sm:text-3xl lg:text-[42px] font-bold leading-tight text-[#232323] mb-6 lg:mb-8">
              Feel free to contact <br className="hidden sm:block" /> us for any query.
            </p>

            <div className="flex flex-col text-left gap-y-3 sm:gap-y-4">
              {/* Phone */}
              <div className="w-full sm:w-4/5 lg:w-full xl:w-4/5 flex items-center gap-x-4 p-3 sm:p-4 rounded-2xl sm:rounded-full hover:bg-[#A8B324]/10 transition-all duration-300">
                <Image src={icon} alt="Phone icon" className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 object-contain" />
                <div className="flex flex-col text-left gap-y-1">
                  <p className="text-sm sm:text-[15px] font-bold text-[#232323]">Phone Number:</p>
                  <p className="text-sm sm:text-[16px] text-[#666E77]">Head office: (210) 123 451</p>
                </div>
              </div>

              {/* Email */}
              <div className="w-full sm:w-4/5 lg:w-full xl:w-4/5 flex items-center gap-x-4 p-3 sm:p-4 rounded-2xl sm:rounded-full hover:bg-[#A8B324]/10 transition-all duration-300">
                <Image src={icon2} alt="Mail icon" className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 object-contain" />
                <div className="flex flex-col text-left gap-y-1 min-w-0">
                  <p className="text-sm sm:text-[15px] font-bold text-[#232323]">Mail Address:</p>
                  <p className="text-sm sm:text-[16px] text-[#666E77] break-all sm:break-normal">
                    webecyenvato12@gmail.com
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="w-full sm:w-4/5 lg:w-full xl:w-4/5 flex items-center gap-x-4 p-3 sm:p-4 rounded-2xl sm:rounded-full hover:bg-[#A8B324]/10 transition-all duration-300">
                <Image src={icon3} alt="Location icon" className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 object-contain" />
                <div className="flex flex-col text-left gap-y-1">
                  <p className="text-sm sm:text-[15px] font-bold text-[#232323]">Office Address:</p>
                  <p className="text-sm sm:text-[16px] text-[#666E77]">254 Lillian Blvd, Holbrook</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="w-full">
            <form onSubmit={handleSubmit} className="w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {/* First Name */}
                <div className="group relative w-full">
                  <input
                    type="text"
                    placeholder="First Name*"
                    className="w-full bg-[#F5F5F7] text-sm sm:text-[16px] p-4 pr-12 rounded-xs outline-none border border-transparent group-hover:border-[#80B500] focus:ring-1 focus:ring-[#80B500] transition-all duration-300"
                  />
                  <IoMdContact className="absolute right-4 top-1/2 -translate-y-1/2 h-6 w-6 text-[#222222] group-hover:text-[#80B500] transition-all duration-300 pointer-events-none" />
                </div>

                {/* Last Name */}
                <div className="group relative w-full">
                  <input
                    type="text"
                    placeholder="Last Name*"
                    className="w-full bg-[#F5F5F7] text-sm sm:text-[16px] p-4 pr-12 rounded-xs outline-none border border-transparent group-hover:border-[#80B500] focus:ring-1 focus:ring-[#80B500] transition-all duration-300"
                  />
                  <IoMdContact className="absolute right-4 top-1/2 -translate-y-1/2 h-6 w-6 text-[#222222] group-hover:text-[#80B500] transition-all duration-300 pointer-events-none" />
                </div>

                {/* Mail Address */}
                <div className="group relative w-full">
                  <input
                    type="email"
                    placeholder="Mail Address"
                    className="w-full bg-[#F5F5F7] text-sm sm:text-[16px] p-4 pr-12 rounded-xs outline-none border border-transparent group-hover:border-[#80B500] focus:ring-1 focus:ring-[#80B500] transition-all duration-300"
                  />
                  <CiMail className="absolute right-4 top-1/2 -translate-y-1/2 h-6 w-6 text-[#222222] group-hover:text-[#80B500] transition-all duration-300 pointer-events-none" />
                </div>

                {/* Phone Number */}
                <div className="group relative w-full">
                  <input
                    type="text"
                    placeholder="Phone Number"
                    className="w-full bg-[#F5F5F7] text-sm sm:text-[16px] p-4 pr-12 rounded-xs outline-none border border-transparent group-hover:border-[#80B500] focus:ring-1 focus:ring-[#80B500] transition-all duration-300"
                  />
                  <FaPhoneAlt className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#222222] group-hover:text-[#80B500] transition-all duration-300 pointer-events-none" />
                </div>
              </div>

              <div className="w-full bg-white flex flex-col items-start mt-4 sm:mt-6 gap-4 sm:gap-5">
                {/* 1. Choose Product Dropdown */}
                <div className="relative w-full">
                  <select
                    value={selectedProduct}
                    onChange={(e) => {
                      setSelectedProduct(e.target.value);
                      setSubmitted(false);
                    }}
                    aria-label="Choose Product"
                    className="w-full appearance-none bg-[#F3F4F6] text-sm sm:text-[15px] text-[#5C6B73] px-4 sm:px-5 py-4 pr-11 rounded-xs focus:outline-none focus:ring-1 focus:ring-[#80B500] cursor-pointer"
                  >
                    <option value="" disabled>
                      Choose Product
                    </option>
                    <option value="Juicy Orange Pack">Juicy Orange Pack</option>
                    <option value="Organic Juice Mix">Organic Juice Mix</option>
                    <option value="Dried Fruit Mix">Dried Fruit Mix</option>
                    <option value="Fresh Vegetables">Fresh Vegetables</option>
                  </select>
                  <FaChevronDown className="w-3.5 h-3.5 text-[#222222] absolute right-4 sm:right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                {/* 2. Enter Message Textarea */}
                <div className="relative w-full">
                  <textarea
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="Enter Message"
                    className="w-full bg-[#F3F4F6] text-sm sm:text-[15px] text-[#222222] placeholder:text-[#5C6B73] px-4 sm:px-5 py-4 pr-11 rounded-xs resize-none focus:outline-none focus:ring-1 focus:ring-[#80B500]"
                  />
                  <FaCommentDots className="w-4 h-4 text-[#222222] absolute right-4 sm:right-5 top-5 pointer-events-none" />
                </div>

                {/* 3. Submit Request Button */}
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#80B500] hover:bg-[#0A472E] text-white text-sm font-medium px-6 py-3.5 rounded-xs transition-colors duration-300 cursor-pointer"
                >
                  <span>Submit Request</span>
                  <FaArrowRight className="w-3.5 h-3.5" />
                </button>

                {submitted && (
                  <p className="text-xs sm:text-sm font-medium text-[#80B500]">
                    Your request for &ldquo;{selectedProduct}&rdquo; has been submitted.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </Container>
    </div>
  );
};