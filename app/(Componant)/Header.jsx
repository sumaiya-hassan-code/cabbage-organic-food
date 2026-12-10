"use client";

import Link from "next/link";
import Image from "next/image";
import Container from "../(Componant)/Container";
import { CiLocationOn } from "react-icons/ci";
import { AiOutlineMail } from "react-icons/ai";
import { FaRegHeart, FaShoppingCart } from "react-icons/fa";
import { IoMdContact } from "react-icons/io";
import logo from "../../public/logo.png";
import CustomLink from "../(Componant)/CustomLink";
import { useCart } from "./CartContext";

const Header = () => {

  const { totalItems } = useCart();

  return (
    <>
    <header className="w-full  bg-[#0A472E] ">
      <Container>
        {/* Top Announcement Bar */}
        <div className="flex items-center justify-between py-5 px-6">
          <div className="flex items-center gap-x-2">
            <div className="flex items-center gap-x-2">
              <CiLocationOn className="text-[#80B500]" />
              <p className="text-[15px] text-white">254 Lillian, Holbrook</p>
              <span className="text-white">|</span>
            </div>
            <div className="flex items-center gap-x-2">
              <AiOutlineMail className="text-[#80B500]" />
              <p className="text-[15px] text-white">info@santizex-site.com</p>
            </div>
          </div>

          <div className="flex items-center gap-x-2">
            <div className="flex items-center gap-x-1">
              <p className="text-[15px] text-white">facebook - behance - pinterest</p>
            </div>
            <span className="text-white">|</span>
            <div className="flex items-center gap-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                <path d="M7.465 14.7406C9.43222 14.7531 11.3238 13.9837 12.7238 12.6016C14.1237 11.2195 14.9173 9.33785 14.93 7.37064C14.9173 5.40342 14.1237 3.52181 12.7238 2.13969C11.3238 0.757565 9.43222 -0.011867 7.465 0.000638364C5.49778 -0.011867 3.60616 0.757565 2.20622 2.13969C0.806285 3.52181 0.0126899 5.40342 0 7.37064C0.0126899 9.33785 0.806285 11.2195 2.20622 12.6016C3.60616 13.9837 5.49778 14.7531 7.465 14.7406Z" fill="#F0F0F0"/>
                <path d="M1.44721 2.91357C0.889328 3.63861 0.479546 4.46633 0.241211 5.34957H3.88321L1.44721 2.91357Z" fill="#0052B4"/>
                <path d="M14.6889 5.34957C14.4505 4.46634 14.0407 3.63863 13.4829 2.91357L11.0469 5.34957H14.6889Z" fill="#0052B4"/>
                <path d="M0.241211 9.3916C0.47957 10.2748 0.88935 11.1025 1.44721 11.8276L3.88321 9.3916H0.241211Z" fill="#0052B4"/>
                <path d="M11.9721 1.44721C11.2471 0.88935 10.4194 0.47957 9.53613 0.241211V3.88321L11.9721 1.44721Z" fill="#0052B4"/>
                <path d="M2.95801 13.2934C3.68309 13.8512 4.51079 14.261 5.39401 14.4994V10.8574L2.95801 13.2934Z" fill="#0052B4"/>
                <path d="M5.39401 0.241211C4.51078 0.47957 3.68306 0.88935 2.95801 1.44721L5.39401 3.88321V0.241211Z" fill="#0052B4"/>
                <path d="M9.53613 14.4994C10.4193 14.261 11.2471 13.8512 11.9721 13.2934L9.53613 10.8574V14.4994Z" fill="#0052B4"/>
                <path d="M11.0469 9.3916L13.4829 11.8276C14.0407 11.1025 14.4505 10.2748 14.6889 9.3916H11.0469Z" fill="#0052B4"/>
                <path d="M14.8672 6.40936H8.43921V0.0623585C7.79288 -0.0207862 7.13855 -0.0207862 6.49221 0.0623585V6.40936H0.0632134C-0.0210711 7.04759 -0.0210711 7.69413 0.0632134 8.33236H6.49121V14.6784C7.13755 14.7616 7.79188 14.7616 8.43821 14.6784V8.33236H14.8662C14.9506 7.69413 14.9516 7.04758 14.8672 6.40936Z" fill="#D80027"/>
                <path d="M9.75586 9.56641L12.8799 12.6904C13.0232 12.5471 13.1602 12.3974 13.2909 12.2414L10.6169 9.56641H9.75586Z" fill="#D80027"/>
                <path d="M5.1738 9.56641L2.0498 12.6904C2.19314 12.8337 2.3428 12.9707 2.4988 13.1014L5.1738 10.4274V9.56641Z" fill="#D80027"/>
                <path d="M5.17465 5.17429L2.05065 2.05029C1.90732 2.19363 1.77032 2.34329 1.63965 2.49929L4.31365 5.17429H5.17465Z" fill="#D80027"/>
                <path d="M9.75586 5.17416L12.8799 2.05016C12.7365 1.90616 12.5869 1.76916 12.4309 1.63916L9.75586 4.31316V5.17416Z" fill="#D80027"/>
              </svg>
              <p className="text-[15px] text-white">EN</p>
            </div>
          </div>
        </div>
      </Container>
    </header>

    {/* Main Navigation Bar */}
        <Container>
          <nav className="bg-white py-8 px-6">
          <div className="flex items-center justify-between gap-x-4">
            <div className="shrink-0">
              <Link href="/">
                <Image src={logo} alt="logo" loading="eager"/>
              </Link>
            </div>

            <div className="flex-1 max-w-2xl">
              <ul className="flex items-center justify-between gap-x-4">
                <li><CustomLink href="/" className="text-[17px] font-bold hover:text-[#80B500] transition-all duration-300">Home</CustomLink></li>
                <li><CustomLink href="/About" className="text-[17px] font-bold hover:text-[#80B500] transition-all duration-300">About</CustomLink></li>
                <li><CustomLink href="/Shop" className="text-[17px] font-bold hover:text-[#80B500] transition-all duration-300">Shop</CustomLink></li>
                <li><CustomLink href="/Page1" className="text-[17px]  font-bold hover:text-[#80B500] transition-all duration-300">Pages</CustomLink></li>
                <li><CustomLink href="/Blog" className="text-[17px] font-bold hover:text-[#80B500] transition-all duration-300">Blog</CustomLink></li>
                <li><CustomLink href="/Contact" className="text-[17px] font-bold hover:text-[#80B500] transition-all duration-300">Contact</CustomLink></li>
              </ul>
            </div>

            <div className="flex items-center gap-x-4 shrink-0">
              <div className="flex items-center gap-x-2">
                <button
                  type="button"
                  aria-label="Wishlist"
                  className="h-8 w-8 rounded-full bg-[#80B500]/20 text-[#80B500] flex items-center justify-center hover:bg-[#80B500] hover:text-white transition-colors duration-300"
                >
                  <FaRegHeart />
                </button>

                <Link href={"/Login"}
                  type="button"
                  aria-label="Account"
                  className="h-8 w-8 rounded-full bg-[#80B500]/20 text-[#80B500] flex items-center justify-center hover:bg-[#80B500] hover:text-white transition-colors duration-300"
                >
                  <IoMdContact />
                </Link>
                <div className="relative">
                  <Link
                  href={"/Cart"}
                  aria-label="Shopping Cart"
                  className="h-8 w-8 rounded-full bg-[#80B500]/20 text-[#80B500] flex items-center justify-center hover:bg-[#80B500] hover:text-white transition-colors duration-300"
                >
                  <FaShoppingCart />
                  {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-[#80B500] text-white text-[10px] font-bold flex items-center justify-center">
                      {totalItems}
                  </span>
                  )}
                </Link>
                </div>
              </div>

              <button
                type="button"
                className="text-[14px] font-bold text-white bg-[#80B500] hover:bg-[#0A472E] transition-colors duration-300 px-5 py-4 whitespace-nowrap shrink-0"
              >
                GET A QUOTE
              </button>
            </div>
          </div>
        </nav>
        </Container>
    </>
    
  );
};

export default Header;