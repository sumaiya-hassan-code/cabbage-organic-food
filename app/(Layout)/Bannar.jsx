"use client";

import React from "react";
import Link from "next/link";
import Container from "../(Componant)/Container";
import Image from "next/image";
import bannar1 from "../../public/slider.png";
import bannar2 from "../../public/slider.png";
import bannar3 from "../../public/slider.png";
import orange from "../../public/orange.png";
import mod from "../../public/mod.png";
import ca from "../../public/ca.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { FaChevronCircleRight } from "react-icons/fa";

const PROMO_CARDS = [
  {
    id: 1,
    badge: "HOT SALES",
    title: "Big Sale",
    subtitle: "Mango & juci",
    bgClass: "bg-[#FE9900]",
    img: orange,
    alt: "orange",
    href: "/Shop",
  },
  {
    id: 2,
    badge: "HOT SALES",
    title: "Save 20%",
    subtitle: "Every Order",
    bgClass: "bg-[#113001]",
    img: mod,
    alt: "mod",
    href: "/Shop",
  },
  {
    id: 3,
    badge: "HERBAL POWDER",
    title: "Up To 20%",
    subtitle: "Every Packge",
    bgClass: "bg-[#80B500]",
    img: ca,
    alt: "ca",
    href: "/Shop",
  },
];

export const Bannar = () => {
  const slides = [
    { id: 1, img: bannar1, alt: "banner 1" },
    { id: 2, img: bannar2, alt: "banner 2" },
    { id: 3, img: bannar3, alt: "banner 3" },
  ];



  return (
    <section className="w-full bg-white pb-10 md:pb-14">
      <Container>
        <div className="relative">
          <Swiper
            spaceBetween={20}
            centeredSlides={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{
              bulletClass:"swiper-pagination-bullet custom-bullet",
              bulletActiveClass:"swiper-pagination-bullet-active custom-bullet-active",
              clickable: true,
            }}
            navigation={true}
            modules={[Autoplay, Pagination, Navigation]}
            className="mySwiper"
          >
            {slides.map((slide) => (
              <SwiperSlide key={slide.id}>
                <Link href={"/Shop"}>
                <Image
                  src={slide.img}
                  alt={slide.alt}
                  className="w-full h-auto object-contain"
                  priority
                />
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="mt-4 md:mt-0 md:relative md:z-20 md:-mt-16 lg:-mt-24 px-0 sm:px-3 lg:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
              {PROMO_CARDS.map((card) => (
                <Link
                  key={card.id}
                  href={card.href}
                  className={`min-h-[165px] lg:min-h-[195px] p-4 lg:p-5 ${card.bgClass} flex items-center justify-between gap-2 overflow-hidden group transition-transform duration-300 hover:-translate-y-1`}
                >
                  <div className="flex flex-col text-left gap-y-1.5 lg:gap-y-2 z-10">
                    <p className="text-[10px] lg:text-[11px] font-bold tracking-wider text-white/95 uppercase">
                      {card.badge}
                    </p>
                    <p className="text-2xl lg:text-[30px] xl:text-[32px] font-normal leading-tight text-white">
                      {card.title}
                    </p>
                    <p className="text-lg lg:text-[22px] xl:text-[26px] font-normal leading-tight text-white/95">
                      {card.subtitle}
                    </p>
                    <span className="text-xs lg:text-[13px] text-white/95 inline-flex items-center gap-x-1.5 pt-1 group-hover:gap-x-2 transition-all">
                      Buy Now{" "}
                      <FaChevronCircleRight className="text-white text-xs" />
                    </span>
                  </div>

                  <div className="shrink-0 self-end">
                    <Image
                      src={card.img}
                      alt={card.alt}
                      className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 xl:w-36 xl:h-36 object-contain"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

