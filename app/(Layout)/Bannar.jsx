"use client";

import React from 'react';
import Container from '../(Componant)/Container';
import Image from 'next/image';
import bannar1 from "../../public/slider.png";
import bannar2 from "../../public/slider.png";
import bannar3 from "../../public/slider.png";
import orange from "../../public/orange.png";
import mod from "../../public/mod.png";
import ca from "../../public/ca.png";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { FaChevronCircleRight } from "react-icons/fa";


export const Bannar = () => {
  const slides = [
    { id: 1, img: bannar1, alt: 'bannar 1' },
    { id: 2, img: bannar2, alt: 'bannar 2' },
    { id: 3, img: bannar3, alt: 'bannar 3' },
  ];

  return (
    <div>
      <Container>
        <Swiper
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{
            delay: 3000, 
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true, 
          }}
          navigation={true} 
          modules={[Autoplay, Pagination, Navigation]}
          className="mySwiper relative"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <Image
                src={slide.img}
                alt={slide.alt}
                className="w-full h-auto object-cover"
                priority
              />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="absolute z-50 -bottom-80 left-1/2 -translate-1/2 w-full">
            <Container>
                <div className="flex items-center justify-between gap-x-10 ">
                    <div className="w-1/3 h-[200px] p-3 bg-[#FE9900] flex items-center justify-between">
                        <div className="flex flex-col text-left gap-y-3">
                            <p className='text-[12px] font-bold text-white'>HOT SALES</p>
                            <p className='text-[32px] text-white'>Big Sale</p>
                            <p className='text-[26px] text-white'>Mango & juci</p>
                            <p className='text-[14px] text-white flex items-center gap-x-2'>Buy Now <FaChevronCircleRight className='text-white' /></p>
                        </div>
                        <div className="">
                            <Image
                            width="1/2"
                            height="40px"
                            src={orange}
                            alt='orange'
                            />
                        </div>
                    </div>
                    <div className="w-1/3 h-[200px] p-3 bg-[#113001] flex items-center justify-between">
                    <div className="flex flex-col text-left gap-y-3">
                            <p className='text-[12px] font-bold text-white'>HOT SALES</p>
                            <p className='text-[32px] text-white'>Save 20%</p>
                            <p className='text-[26px] text-white'>Every Order</p>
                            <p className='text-[14px] text-white flex items-center gap-x-2'>Buy Now <FaChevronCircleRight className='text-white' /></p>
                        </div>
                        <div className="">
                            <Image
                            width="1/2"
                            height="40px"
                            src={mod}
                            alt='mod'
                            />
                        </div>
                    </div>
                    <div className="w-1/3 h-[200px] p-3 bg-[#80B500] flex items-center justify-between">
                    <div className="flex flex-col text-left gap-y-3">
                            <p className='text-[12px] font-bold text-white'>HERBAL POWDER</p>
                            <p className='text-[32px] text-white'>Up To 20%</p>
                            <p className='text-[26px] text-white'>Every Packge</p>
                            <p className='text-[14px] text-white flex items-center gap-x-2'>Buy Now <FaChevronCircleRight className='text-white' /></p>
                        </div>
                        <div className="">
                            <Image
                            width="1/2"
                            height="40px"
                            src={ca}
                            alt='ca'
                            />
                        </div>
                    </div>
                </div>
            </Container>
        </div>
      </Container>
    </div>
  );
};