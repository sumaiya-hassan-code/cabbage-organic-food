"use client";
import React, { useState } from "react";
import { useCart } from "../(Componant)/CartContext";
import Link from "next/link";
import Image from "next/image";
import Container from "../(Componant)/Container";
import Cinnamon from "../../public/Cinnamon.png"
import company_logo from "../../public/company_logo.png"


const Checkout = () => {

  const { cartItems, totalPrice } = useCart();

  const [contact, setContact] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [apartment, setApartment] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("Bangladesh");
  const [postalCode, setPostalCode] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const shippingFee = cartItems.length > 0 ? 5.0 : 0;
  const grandTotal = totalPrice + shippingFee;

  const handleContinueShipping = (e) => {
    e.preventDefault();
    if (!contact.trim() || !firstName.trim() || !address.trim()) {
      setStatusMessage("Please fill out contact info, first name, and address.");
      return;
    }
    setStatusMessage("Shipping details saved. Proceeding to next step.");
  };

  return (
    <>
    <section className="w-full relative bg-[#F6F6F6] p-40">
        <Container>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#222222] mb-2">
            Cheakout
          </h1>
          <div className="flex items-center gap-2 text-sm text-[#647589]">
            <Link href="/" className="hover:text-[#80B500] transition-colors">
              Home
            </Link>
            <span>&gt;</span>
            <span className="text-[#80B500] font-medium">Cheakout</span>
          </div>
          <Image
          src={Cinnamon}
          alt="Cinnamon"
          className=" absolute bottom-0 left-0"
          />
        </Container>
    </section>
    <section className="w-full">
      <Container>
        <div className="mt-20">
          <h1 className="text-[28px] sm:text-2xl font-bold text-[#222222]">
            Xprako Demo
          </h1>
          <p className="text-xs text-[#647589] mt-1">
            Cart &gt; Information &gt; Shipping &gt; Payment
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 md:py-24 gap-8 items-start">
          {/* Left: Contact & Shipping Form (7 cols) */}
          <form
            onSubmit={handleContinueShipping}
            className="lg:col-span-7 bg-[#F4F4FC] rounded-xs p-6 sm:p-8 space-y-6"
          >
            {/* Contact Information */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h2 className="text-sm sm:text-base font-bold text-[#222222]">
                  Contact Information
                </h2>
                <p className="text-xs text-[#647589]">
                  Already have an account?{" "}
                  <Link
                    href="/Login"
                    className="text-[#80B500] font-medium hover:underline"
                  >
                    Log in
                  </Link>
                </p>
              </div>

              <input
                type="text"
                value={contact}
                onChange={(e) => {
                  setContact(e.target.value);
                  setStatusMessage("");
                }}
                placeholder="Email or mobile phone number"
                className="w-full border-b-2 border-gray-200 rounded-xs px-3.5 py-2.5 text-xs sm:text-sm text-[#222222] placeholder:text-[#647589] focus:outline-none focus:border-[#80B500]"
              />

              <label className="flex items-center gap-2 text-xs text-[#647589] mt-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="accent-[#80B500] rounded-xs cursor-pointer"
                />
                <span>Keep me up to date on news and exclusive offers</span>
              </label>
            </div>

            {/* Shipping Address */}
            <div className="pt-2">
              <h2 className="text-sm sm:text-base font-bold text-[#222222] mb-4">
                Shipping address
              </h2>

              <div className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                      setStatusMessage("");
                    }}
                    placeholder="First name (optional)"
                    className="w-full border-b-2 border-gray-200 rounded-xs px-3.5 py-2.5 text-xs sm:text-sm text-[#222222] placeholder:text-[#647589] focus:outline-none focus:border-[#80B500]"
                  />
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last name"
                    className="w-full border-b-2 border-gray-200 rounded-xs px-3.5 py-2.5 text-xs sm:text-sm text-[#222222] placeholder:text-[#647589] focus:outline-none focus:border-[#80B500]"
                  />
                </div>

                <input
                  type="text"
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    setStatusMessage("");
                  }}
                  placeholder="Address"
                  className="w-full border-b-2 border-gray-200 rounded-xs px-3.5 py-2.5 text-xs sm:text-sm text-[#222222] placeholder:text-[#647589] focus:outline-none focus:border-[#80B500]"
                />

                <input
                  type="text"
                  value={apartment}
                  onChange={(e) => setApartment(e.target.value)}
                  placeholder="Apartment, suite, etc. (optional)"
                  className="w-full border-b-2 border-gray-200 rounded-xs px-3.5 py-2.5 text-xs sm:text-sm text-[#222222] placeholder:text-[#647589] focus:outline-none focus:border-[#80B500]"
                />

                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="w-full border-b-2 border-gray-200 rounded-xs px-3.5 py-2.5 text-xs sm:text-sm text-[#222222] placeholder:text-[#647589] focus:outline-none focus:border-[#80B500]"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="Country / Region"
                    className="w-full border-b-2 border-gray-200 rounded-xs px-3.5 py-2.5 text-xs sm:text-sm text-[#222222] placeholder:text-[#647589] focus:outline-none focus:border-[#80B500]"
                  />
                  <input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="Postal Code"
                    className="w-full border-b-2 border-gray-200 rounded-xs px-3.5 py-2.5 text-xs sm:text-sm text-[#222222] placeholder:text-[#647589] focus:outline-none focus:border-[#80B500]"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="bg-[#80B500] hover:bg-[#0A472E] text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-xs transition-colors cursor-pointer"
              >
                Continue Shipping
              </button>

              {statusMessage && (
                <p className="text-xs font-medium text-[#80B500] mt-3">
                  {statusMessage}
                </p>
              )}
            </div>
          </form>

          {/* Right: Order Summary & Totals (5 cols) */}
          <div className="lg:col-span-5 rounded-xs space-y-6">
            <div className="p-2 ">
              {cartItems.length === 0 ? (
              <p className="text-xs sm:text-sm text-[#647589] text-center py-6">
                No items in cart.{" "}
                <Link href="/Shop" className="text-[#80B500] font-semibold">
                  Go to Shop
                </Link>
              </p>
            ) : (
              <div className="divide-y divide-gray-100  border-b-2 border-gray-300 ">
                {cartItems.map((item, idx) => (
                  <div
                    key={`${item.id}-${item.title}-${idx}`}
                    className="py-3.5 first:pt-0 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-20.75 h-21.75 bg-[#D9D9D9] rounded-xs relative overflow-hidden shrink-0">
                        {item.image && (
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover"
                          />
                        )}
                      </div>
                      <div className="flex flex-col gap-y-2">
                        <p className="text-xs sm:text-sm font-semibold text-[#222222]">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-[#647589]">
                          {item.category || "Organic Fresh"}
                        </p>
                        <p className="text-[11px] text-[#647589]">
                          Quantity: {item.quantity}
                        </p>
                      </div>
                    </div>

                    <span className="text-xs sm:text-sm font-semibold text-[#222222]">
                      £{(Number(item.price) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            )}
            </div>
            <div className="bg-[#F4F4FC] p-5 flex flex-col gap-y-5">
              <div className="pt-4 space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between border-b-2 pb-2 border-gray-200 ">
                <span className="text-[#647589]">Subtotals</span>
                <span className="font-semibold text-[#222222]">
                  £{totalPrice.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between border-b-2 pb-2 border-gray-200 ">
                <span className="text-[#647589]">Totals</span>
                <span className="font-bold text-[#222222]">
                  £{grandTotal.toFixed(2)}
                </span>
              </div>
            </div>

            <label className="flex items-center gap-x-2 text-[11px] text-[#647589]">
              <input 
              className= "accent-[#80B500] rounded-xs cursor-pointer"
              type="checkbox" />
              Shipping &amp; taxes calculated at checkout
            </label>

            <button
              type="button"
              onClick={handleContinueShipping}
              className="w-full bg-[#80B500] hover:bg-[#0A472E] text-white text-xs sm:text-sm font-semibold py-3 rounded-xs transition-colors cursor-pointer"
            >
              Proceed To Checkout
            </button>
              </div>
          </div>
        </div>
      </Container>
      <Image
        src={company_logo}
        alt="company_logo"
        className="w-full h-30"
        />
    </section>
    </>
  )
}

export default Checkout