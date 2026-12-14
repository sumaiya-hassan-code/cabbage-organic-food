"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "../(Componant)/Container";
import { useCart } from "../(Componant)/CartContext";
import { FaTrash, FaPlus, FaMinus, FaShoppingBag } from "react-icons/fa";
import Cinnamon from "../../public/Cinnamon.png"
export default function CartPage() {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();

  const shippingCost = cartItems.length > 0 ? 5.0 : 0;
  const grandTotal = totalPrice + shippingCost;

  return (
    <div className="w-full bg-white">
      <section className="w-full relative bg-[#F6F6F6] p-40">
        <Container>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#222222] mb-2">
            Shopping Cart
          </h1>
          <div className="flex items-center gap-2 text-sm text-[#647589]">
            <Link href="/" className="hover:text-[#80B500] transition-colors">
              Home
            </Link>
            <span>&gt;</span>
            <span className="text-[#80B500] font-medium">Cart</span>
          </div>
          <Image
          src={Cinnamon}
          alt="Cinnamon"
          className=" absolute bottom-0 left-0"
          />
        </Container>
      </section>

      {/* Cart Content */}
      <section className="w-full py-16 md:py-24 bg-[#FAFAFA]">
        <Container>
          {cartItems.length === 0 ? (
            <div className="border border-gray-200 bg-white rounded-xs p-12 text-center space-y-4">
              <FaShoppingBag className="mx-auto text-4xl text-[#80B500]/50" />
              <h2 className="text-xl font-bold text-[#222222]">
                Your cart is currently empty
              </h2>
              <p className="text-sm text-[#647589]">
                Add some fresh organic products from our shop to see them here.
              </p>
              <Link
                href="/Shop"
                className="inline-block bg-[#80B500] hover:bg-[#0A472E] text-white text-sm font-semibold px-6 py-3 rounded-xs transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Cart Items Table + Promo & Clear Cart (8 cols) */}
              <div className="lg:col-span-8 bg-white border border-gray-200 rounded-xs p-4 sm:p-6">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="text-[22px] font-bold text-[#222222] border-b border-gray-200">
                        <th className="py-3.5 pr-4">Product</th>
                        <th className="py-3.5 px-4">Price</th>
                        <th className="py-3.5 px-4">Quantity</th>
                        <th className="py-3.5 pl-4 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                      {cartItems.map((item, index) => (
                        <tr key={`${item.id}-${item.title}-${index}`}>
                          {/* Product Image + Title + Meta */}
                          <td className="py-5 pr-4">
                            <div className="flex items-center gap-4">
                              <div className="w-16 h-16 bg-[#D9D9D9] rounded-xs relative overflow-hidden shrink-0">
                                {item.image && (
                                  <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover"
                                  />
                                )}
                              </div>
                              <div>
                                <p className="font-semibold text-[#222222] text-sm">
                                  {item.title}
                                </p>
                                <p className="text-[11px] text-[#647589] mt-0.5">
                                  {item.category || "Organic Fresh"}
                                </p>
                                <p className="text-[11px] text-[#647589]">
                                  Quantity: {item.quantity}
                                </p>
                              </div>
                            </div>
                          </td>

                          {/* Unit Price */}
                          <td className="py-5 px-4 text-xs sm:text-sm font-medium text-[#222222]">
                            ${Number(item.price).toFixed(2)}
                          </td>

                          {/* Quantity Controls */}
                          <td className="py-5 px-4">
                            <div className="inline-flex items-center border border-gray-200 rounded-xs">
                              <button
                                type="button"
                                onClick={() => decreaseQty(item.id, item.title)}
                                aria-label="Decrease quantity"
                                className="px-2 py-1 text-[11px] text-[#647589] hover:text-[#80B500] cursor-pointer"
                              >
                                <FaMinus />
                              </button>
                              <span className="px-2.5 py-1 text-xs font-semibold text-[#222222]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => increaseQty(item.id, item.title)}
                                aria-label="Increase quantity"
                                className="px-2 py-1 text-[11px] text-[#647589] hover:text-[#80B500] cursor-pointer"
                              >
                                <FaPlus />
                              </button>
                            </div>
                          </td>

                          {/* Row Total + Remove */}
                          <td className="py-5 pl-4 text-right">
                            <div className="inline-flex items-center gap-3">
                              <span className="font-semibold text-xs sm:text-sm text-[#222222]">
                                ${(Number(item.price) * item.quantity).toFixed(2)}
                              </span>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.id, item.title)}
                                aria-label={`Remove ${item.title}`}
                                className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                              >
                                <FaTrash className="text-xs" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Bottom Promo Code & Clear Cart Bar */}
                <div className="flex items-center sm:flex-row sm:items-center justify-between gap-4 pt-6 mt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="flex flex-col">
                      <p className="text-[14px]">Add promo Code</p>
                      <input
                      type="text"
                      placeholder=""
                      className="border-2 border-gray-200 rounded-xs px-3 py-2 text-xs text-[#222222] w-44 sm:w-52 focus:outline-none focus:border-[#80B500]"/>
                    </div>
                    <button
                      type="button"
                      className="bg-[#80B500] hover:bg-[#0A472E] -ml-10 mt-5.5 text-white text-[11px] font-semibold uppercase px-3 py-2.5 rounded-xs transition-colors cursor-pointer">
                      APPLY
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={clearCart}
                    className="border border-[#80B500] text-[#80B500] text-[12px] font-medium px-4 py-2 rounded-xs transition-colors self-start sm:self-auto cursor-pointer"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>

              {/* Right: Cart Totals + Calculate Shipping (4 cols) */}
              <div className="lg:col-span-4 space-y-6">
                {/* Cart Totals Card */}
                <div className="">
                  <h2 className="text-[22px] font-bold text-[#222222] mb-4 text-center">
                    Cart Totals
                  </h2>
                  <div className="bg-[#F4F4FC] flex flex-col gap-y-5 rounded-xs p-6">
                    <div className="space-y-3 text-xs sm:text-sm">
                    <div className="flex items-center justify-between py-4 border-b-2 border-gray-200">
                      <span className="text-[#647589]">Subtotal</span>
                      <span className="font-semibold text-[#222222]">
                        ${totalPrice.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-4 border-b-2 border-gray-200">
                      <span className="text-[#647589]">Total</span>
                      <span className="font-bold text-[#222222]">
                        ${grandTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <label className="text-[11px] text-[#647589] flex items-center gap-x-2 mt-3 mb-4">
                    <input 
                    className="accent-[#80B500]"
                    type="checkbox" />
                    Shipping &amp; taxes calculated at checkout
                  </label>

                  <Link
                    href="/Checkout"
                    className="block w-full text-center bg-[#80B500] hover:bg-[#0A472E] text-white text-xs sm:text-sm font-semibold py-3 rounded-xs transition-colors"
                  >
                    Proceed To Checkout
                  </Link>
                  </div>
                </div>

                {/* Calculate Shipping Card */}
                <div className="">
                  <h3 className="text-[22px] font-bold text-[#222222] mb-4 text-center">
                    Calculate Shipping
                  </h3>
                  <div className="bg-[#F4F4FC] p-6 flex flex-col gap-y-6">
                    <input
                      type="text"
                      defaultValue="Bangladesh"
                      placeholder="Country / Region"
                      className="w-full border-b-2 border-gray-200 rounded-xs px-3 py-2 text-xs text-[#222222] focus:outline-none focus:border-[#80B500]"
                    />
                    <input
                      type="text"
                      placeholder="City / Address"
                      className="w-full border-b-2 border-gray-200 rounded-xs px-3 py-2 text-xs text-[#222222] focus:outline-none focus:border-[#80B500]"
                    />
                    <input
                      type="text"
                      placeholder="Postal Code"
                      className="w-full border-b-2 border-gray-200 rounded-xs px-3 py-2 text-xs text-[#222222] focus:outline-none focus:border-[#80B500]"
                    />
                    <button
                      type="button"
                      className="bg-[#80B500] hover:bg-[#0A472E] text-white text-xs font-semibold px-4 py-2.5 rounded-xs transition-colors cursor-pointer"
                    >
                      Calculate Shipping
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}