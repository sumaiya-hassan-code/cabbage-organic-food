"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "../(Componant)/Container";
import { CiLocationOn } from "react-icons/ci";
import { AiOutlineMail } from "react-icons/ai";
import { FaRegHeart, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { IoMdContact } from "react-icons/io";
import logo from "../../public/logo.png";
import CustomLink from "../(Componant)/CustomLink";
import { useCart } from "./CartContext";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/About" },
  { label: "Shop", href: "/Shop" },
  { label: "Pages", href: "/Page1" },
  { label: "Blog", href: "/Blog" },
  { label: "Contact", href: "/Contact" },
];

const Header = () => {
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="w-full bg-white border-b border-gray-100">
      {/* Top Announcement Bar */}
      <div className="w-full bg-[#0A472E]">
        <Container>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 py-2.5 sm:py-3.5 px-4 sm:px-6 text-xs sm:text-[14px] text-white">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
              <div className="flex items-center gap-x-1.5">
                <CiLocationOn className="text-[#80B500] text-base shrink-0" />
                <p className="truncate">254 Lillian, Holbrook</p>
              </div>
              <span className="hidden md:inline text-white/50">|</span>
              <div className="flex items-center gap-x-1.5">
                <AiOutlineMail className="text-[#80B500] text-base shrink-0" />
                <p className="truncate">info@santizex-site.com</p>
              </div>
            </div>

            <div className="flex items-center justify-center sm:justify-end gap-x-3">
              <p className="hidden md:block text-white/90">
                facebook - behance - pinterest
              </p>
              <span className="hidden md:inline text-white/50">|</span>
              <div className="flex items-center gap-x-1.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  className="shrink-0"
                >
                  <path
                    d="M7.465 14.7406C9.43222 14.7531 11.3238 13.9837 12.7238 12.6016C14.1237 11.2195 14.9173 9.33785 14.93 7.37064C14.9173 5.40342 14.1237 3.52181 12.7238 2.13969C11.3238 0.757565 9.43222 -0.011867 7.465 0.000638364C5.49778 -0.011867 3.60616 0.757565 2.20622 2.13969C0.806285 3.52181 0.0126899 5.40342 0 7.37064C0.0126899 9.33785 0.806285 11.2195 2.20622 12.6016C3.60616 13.9837 5.49778 14.7531 7.465 14.7406Z"
                    fill="#F0F0F0"
                  />
                  <path
                    d="M1.44721 2.91357C0.889328 3.63861 0.479546 4.46633 0.241211 5.34957H3.88321L1.44721 2.91357Z"
                    fill="#0052B4"
                  />
                  <path
                    d="M14.6889 5.34957C14.4505 4.46634 14.0407 3.63863 13.4829 2.91357L11.0469 5.34957H14.6889Z"
                    fill="#0052B4"
                  />
                  <path
                    d="M0.241211 9.3916C0.47957 10.2748 0.88935 11.1025 1.44721 11.8276L3.88321 9.3916H0.241211Z"
                    fill="#0052B4"
                  />
                  <path
                    d="M11.9721 1.44721C11.2471 0.88935 10.4194 0.47957 9.53613 0.241211V3.88321L11.9721 1.44721Z"
                    fill="#0052B4"
                  />
                  <path
                    d="M2.95801 13.2934C3.68309 13.8512 4.51079 14.261 5.39401 14.4994V10.8574L2.95801 13.2934Z"
                    fill="#0052B4"
                  />
                  <path
                    d="M5.39401 0.241211C4.51078 0.47957 3.68306 0.88935 2.95801 1.44721L5.39401 3.88321V0.241211Z"
                    fill="#0052B4"
                  />
                  <path
                    d="M9.53613 14.4994C10.4193 14.261 11.2471 13.8512 11.9721 13.2934L9.53613 10.8574V14.4994Z"
                    fill="#0052B4"
                  />
                  <path
                    d="M11.0469 9.3916L13.4829 11.8276C14.0407 11.1025 14.4505 10.2748 14.6889 9.3916H11.0469Z"
                    fill="#0052B4"
                  />
                  <path
                    d="M14.8672 6.40936H8.43921V0.0623585C7.79288 -0.0207862 7.13855 -0.0207862 6.49221 0.0623585V6.40936H0.0632134C-0.0210711 7.04759 -0.0210711 7.69413 0.0632134 8.33236H6.49121V14.6784C7.13755 14.7616 7.79188 14.7616 8.43821 14.6784V8.33236H14.8662C14.9506 7.69413 14.9516 7.04758 14.8672 6.40936Z"
                    fill="#D80027"
                  />
                  <path
                    d="M9.75586 9.56641L12.8799 12.6904C13.0232 12.5471 13.1602 12.3974 13.2909 12.2414L10.6169 9.56641H9.75586Z"
                    fill="#D80027"
                  />
                  <path
                    d="M5.1738 9.56641L2.0498 12.6904C2.19314 12.8337 2.3428 12.9707 2.4988 13.1014L5.1738 10.4274V9.56641Z"
                    fill="#D80027"
                  />
                  <path
                    d="M5.17465 5.17429L2.05065 2.05029C1.90732 2.19363 1.77032 2.34329 1.63965 2.49929L4.31365 5.17429H5.17465Z"
                    fill="#D80027"
                  />
                  <path
                    d="M9.75586 5.17416L12.8799 2.05016C12.7365 1.90616 12.5869 1.76916 12.4309 1.63916L9.75586 4.31316V5.17416Z"
                    fill="#D80027"
                  />
                </svg>
                <p>EN</p>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Navigation Bar */}
      <Container>
        <nav className="bg-white py-4 md:py-6 px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="shrink-0 flex items-center">
            <Image
              src={logo}
              alt="logo"
              loading="eager"
              className="h-9 sm:h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-x-6 xl:gap-x-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <CustomLink
                  href={item.href}
                  className="text-[16px] xl:text-[17px] font-bold hover:text-[#80B500] transition-colors duration-300 whitespace-nowrap"
                >
                  {item.label}
                </CustomLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              aria-label="Wishlist"
              className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-[#80B500]/20 text-[#80B500] flex items-center justify-center hover:bg-[#80B500] hover:text-white transition-colors duration-300 cursor-pointer"
            >
              <FaRegHeart className="text-xs sm:text-sm" />
            </button>

            <Link
              href="/Login"
              aria-label="Account"
              className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-[#80B500]/20 text-[#80B500] flex items-center justify-center hover:bg-[#80B500] hover:text-white transition-colors duration-300"
            >
              <IoMdContact className="text-base sm:text-lg" />
            </Link>

            <Link
              href="/Cart"
              aria-label="Shopping Cart"
              className="relative h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-[#80B500]/20 text-[#80B500] flex items-center justify-center hover:bg-[#80B500] hover:text-white transition-colors duration-300"
            >
              <FaShoppingCart className="text-xs sm:text-sm" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-[#80B500] text-white text-[10px] font-bold flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            <Link
              href="/Contact"
              className="hidden sm:inline-flex items-center justify-center text-[13px] lg:text-[14px] font-bold text-white bg-[#80B500] hover:bg-[#0A472E] transition-colors duration-300 px-4 lg:px-5 py-2.5 lg:py-3 rounded-xs whitespace-nowrap"
            >
              GET A QUOTE
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden h-9 w-9 rounded-xs border border-gray-200 text-[#222222] hover:text-[#80B500] hover:border-[#80B500] flex items-center justify-center transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3">
            <ul className="flex flex-col space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <CustomLink
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1.5 text-[16px] font-bold text-[#222222] hover:text-[#80B500] transition-colors"
                  >
                    {item.label}
                  </CustomLink>
                </li>
              ))}
            </ul>

            <div className="pt-2 border-t border-gray-100 sm:hidden">
              <Link
                href="/Contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center text-[13px] font-bold text-white bg-[#80B500] hover:bg-[#0A472E] transition-colors px-4 py-2.5 rounded-xs"
              >
                GET A QUOTE
              </Link>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
};

export default Header;