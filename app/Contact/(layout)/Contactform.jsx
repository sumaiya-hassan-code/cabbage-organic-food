"use client";
import React, { useState } from "react";
import Container from '../../(Componant)/Container'
import icon from "../../../public/call.png"
import icon2 from "../../../public/mail.png"
import icon3 from "../../../public/location.png"
import Image from 'next/image'
import { IoMdContact } from "react-icons/io";
import { CiMail } from "react-icons/ci";
import { FaPhoneAlt } from "react-icons/fa";
import { FaChevronDown, FaCommentDots, FaArrowRight } from "react-icons/fa";



export const Contactform = () => {

    const [selectedProduct, setSelectedProduct] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedProduct || !message.trim()) return;
    setSubmitted(true);}

  return (
    <div className='bg-white p-20'>
        <Container>
            <div className="bg-white rounded-md shadow-2xl p-10 grid lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-1">
                <div className="">
                    <p className='text-[42px] font-bold'> Feel free to contact <br /> us for any query.</p>
                    <div className="flex flex-col text-left gap-y-4">
                        <div className="w-2/3 flex items-center gap-x-4 p-4 rounded-full hover:bg-[#A8B324]/10 transition-all duration-300">
                            <Image
                            src={icon}
                            alt='icon'
                            />
                            <div className="flex flex-col text-left gap-y-2">
                            <p className='text-[15px] font-bold text-[#232323]'>Phone Number:</p>
                            <p className='text-[16px] text-[#666E77]'>Head office: (210) 123 451</p>
                            </div>
                        </div>
                        <div className="w-2/3 flex items-center gap-x-4 p-4 rounded-full hover:bg-[#A8B324]/10 transition-all duration-300">
                            <Image
                            src={icon2}
                            alt='icon'
                            />
                            <div className="flex flex-col text-left gap-y-2">
                            <p className='text-[15px] font-bold text-[#232323]'>Mail Address:</p>
                            <p className='text-[16px] text-[#666E77]'>webecyenvato12@gmail.com</p>
                            </div>
                        </div>
                        <div className="w-2/3 flex items-center gap-x-4 p-4 rounded-full hover:bg-[#A8B324]/10 transition-all duration-300">
                            <Image
                            src={icon3}
                            alt='icon'
                            />
                            <div className="flex flex-col text-left gap-y-2">
                            <p className='text-[15px] font-bold text-[#232323]'>Office Address:</p>
                            <p className='text-[16px] text-[#666E77]'>254 Lillian Blvd, Holbrook</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="">
                    <form>
                        <div className="grid lg:grid-cols-2 sm:grid-cols-1 gap-10">
                        <div className=" group relative w-2/4">
                        <input type="text"
                        placeholder='First Name*'
                        className='bg-[#F5F5F7] text-[16px] p-4 outline-none group-hover:border-[#80B500] focus:ring-1 focus:ring-[#80B500]'
                        />
                        <IoMdContact className=' absolute left-50 top-3 h-7 w-7 group-hover:text-[#80B500] transition-all duration-300 '/>
                        </div>
                        <div className=" group relative w-2/4">
                        <input type="text"
                        placeholder='Last Name*'
                        className='bg-[#F5F5F7] text-[16px] p-4 outline-none group-hover:border-[#80B500] focus:ring-1 focus:ring-[#80B500]'
                        />
                        <IoMdContact className=' absolute left-50 top-3 h-7 w-7 group-hover:text-[#80B500] transition-all duration-300 '/>
                        </div>
                        <div className=" group relative w-2/4">
                        <input type="e-mail"
                        placeholder='Mail Address'
                        className='bg-[#F5F5F7] text-[16px] p-4 outline-none group-hover:border-[#80B500] focus:ring-1 focus:ring-[#80B500]'
                        />
                        <CiMail className=' absolute left-50 top-3 h-7 w-7 group-hover:text-[#80B500] transition-all duration-300 '/>
                        </div>
                        <div className=" group relative w-2/4">
                        <input type="text"
                        placeholder='Phone Number'
                        className='bg-[#F5F5F7] text-[16px] p-4 outline-none group-hover:border-[#80B500] focus:ring-1 focus:ring-[#80B500]'
                        />
                        <FaPhoneAlt className=' absolute left-50 top-3 h-7 w-7 group-hover:text-[#80B500] transition-all duration-300 '/>
                        </div>
                        </div>
                        <div onSubmit={handleSubmit} className="w-full bg-white flex flex-col items-start mt-10 gap-5">
                                {/* 1. Choose Product Dropdown */}
                                <div className="relative w-full">
        <select
          value={selectedProduct}
          onChange={(e) => {
            setSelectedProduct(e.target.value);
            setSubmitted(false);
          }}
          aria-label="Choose Product"
          className="w-full appearance-none bg-[#F3F4F6] text-sm sm:text-[15px] text-[#5C6B73] px-5 py-4 pr-11 rounded-xs focus:outline-none focus:ring-1 focus:ring-[#80B500] cursor-pointer"
        >
          <option value="" disabled>
            Choose Product
          </option>
          <option value="Juicy Orange Pack">Juicy Orange Pack</option>
          <option value="Organic Juice Mix">Organic Juice Mix</option>
          <option value="Dried Fruit Mix">Dried Fruit Mix</option>
          <option value="Fresh Vegetables">Fresh Vegetables</option>
        </select>

        <FaChevronDown className="w-3.5 h-3.5 text-[#222222] absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                </div>

                                {/* 2. Enter Message Textarea with Top-Right Icon */}
                                <div className="relative w-full">
        <textarea
          rows={6}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setSubmitted(false);
          }}
          placeholder="Enter Messege"
          className="w-full bg-[#F3F4F6] text-sm sm:text-[15px] text-[#222222] placeholder:text-[#5C6B73] px-5 py-4 pr-11 rounded-xs resize-none focus:outline-none focus:ring-1 focus:ring-[#80B500]"
        />

        <FaCommentDots className="w-4 h-4 text-[#222222] absolute right-5 top-5 pointer-events-none" />
                                </div>

                                {/* 3. Submit Request Button */}
                                <button
        type="submit"
        className="inline-flex items-center gap-2 bg-[#80B500] hover:bg-[#0A472E] text-white text-sm font-medium px-6 py-3.5 rounded-xs transition-colors duration-300 cursor-pointer"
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
  )
}

