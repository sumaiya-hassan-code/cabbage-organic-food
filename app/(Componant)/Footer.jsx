import React from "react";
import footer from "../../public/footer.png";
import logo from "../../public/logo2.png";
import Group1 from "../../public/Group 15657.png";
import Container from "./Container";
import Image from "next/image";
import { FaFacebookF, FaTwitter, FaPinterestP } from "react-icons/fa";
import { SiVitess } from "react-icons/si";
import { CiLocationOn } from "react-icons/ci";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="w-full">
        {/* Main Footer with Background Image */}
        <div
          style={{ backgroundImage: `url(${footer.src})` }}
          className="w-full bg-cover bg-center bg-no-repeat bg-[#171B2A] pt-28 pb-16 px-6 md:px-10"
        >
          <Container>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* About Us */}
            <div className="flex flex-col text-left gap-y-4">
              <h3 className="text-2xl font-bold text-white">About Us.</h3>
              <p className="text-[14px] text-white/90 leading-relaxed">
                Corporate clients and leisure travelers has been relying on
                Groundlink for dependable safe, and professional chauffeured car
                service in major cities across World. Indeed it has been more
                than one decade and five years that Groundlink
              </p>

              {/* Social Icons (Fixed without absolute) */}
              <div className="flex items-center gap-x-3 mt-2">
                <a
                  href="#"
                  aria-label="Facebook"
                  className="h-10 w-10 rounded-full bg-[#E2E2EB] text-[#6A7695] hover:bg-[#80B500] hover:text-[#FBFBFD] flex items-center justify-center transition-all duration-300"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="#"
                  aria-label="Twitter"
                  className="h-10 w-10 rounded-full bg-[#E2E2EB] text-[#6A7695] hover:bg-[#80B500] hover:text-[#FBFBFD] flex items-center justify-center transition-all duration-300"
                >
                  <FaTwitter />
                </a>
                <a
                  href="#"
                  aria-label="Vimeo"
                  className="h-10 w-10 rounded-full bg-[#E2E2EB] text-[#6A7695] hover:bg-[#80B500] hover:text-[#FBFBFD] flex items-center justify-center transition-all duration-300"
                >
                  <SiVitess />
                </a>
                <a
                  href="#"
                  aria-label="Pinterest"
                  className="h-10 w-10 rounded-full bg-[#E2E2EB] text-[#6A7695] hover:bg-[#80B500] hover:text-[#FBFBFD] flex items-center justify-center transition-all duration-300"
                >
                  <FaPinterestP />
                </a>
              </div>
            </div>

            {/* Useful Links */}
            <div className="flex flex-col text-left gap-y-4">
              <h3 className="text-2xl font-bold text-white">Useful Links</h3>
              <ul className="flex flex-col text-left gap-y-2.5 text-[14px] text-white/90">
                <li>
                  <Link href="/About" className="hover:text-[#80B500] transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/Blog" className="hover:text-[#80B500] transition-colors">
                    News
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-[#80B500] transition-colors">
                    Partners
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-[#80B500] transition-colors">
                    Room Details
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-[#80B500] transition-colors">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/Contact" className="hover:text-[#80B500] transition-colors">
                    Contacts
                  </Link>
                </li>
              </ul>
            </div>

            {/* Help? */}
            <div className="flex flex-col text-left gap-y-4">
              <h3 className="text-2xl font-bold text-white">Help?</h3>
              <ul className="flex flex-col text-left gap-y-2 text-[14px] text-white/90">
                <li>
                  <Link href="/" className="hover:text-[#80B500] transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-[#80B500] transition-colors">
                    Term &amp; conditions
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-[#80B500] transition-colors">
                    Reporting
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-[#80B500] transition-colors">
                    Room Details
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-[#80B500] transition-colors">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-[#80B500] transition-colors">
                    Support Policy
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-[#80B500] transition-colors">
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>

            {/* Logo & Newsletter */}
            <div className="flex flex-col text-left gap-y-4">
              <div>
                <Image src={logo} alt="Cabbage footer logo" className="h-10 w-auto object-contain" />
              </div>
              <p className="text-[15px] text-white/90 leading-relaxed">
                We are a team of designers and developers create high quality
                Magento, Prestashop,
              </p>
              <div className="flex items-center gap-x-2 text-[15px] text-white">
                <CiLocationOn className="text-[#80B500] text-xl shrink-0" />
                <p>254 Lillian Blvd, Holbrook</p>
              </div>
              <form className="relative flex items-center bg-white rounded-xs overflow-hidden">
                <input
                  placeholder="Enter email address"
                  className="text-[14px] text-[#42518B] w-full py-2.5 pl-3 pr-24 bg-white focus:outline-none"
                  type="email"
                />
                <button
                  type="submit"
                  className="absolute right-1 bg-[#80B500] hover:bg-[#0A472E] transition-colors px-3 py-1.5 text-white text-[14px] font-medium cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
          </Container>
        </div>

        {/* Copyright Area */}
        <div className="bg-[#36373d] py-6 px-6 md:px-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[15px] text-white text-center sm:text-left">
              © TunaThemes 2024 All rights reserved.
            </p>
            <Image src={Group1} alt="Payment methods" className="h-6 w-auto object-contain" />
          </div>
        </div>
    </footer>
  );
};

export default Footer;