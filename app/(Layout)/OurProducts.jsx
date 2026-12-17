"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "../(Componant)/Container";
import { FaShoppingCart, FaRegHeart, FaSearchPlus } from "react-icons/fa";
import { useCart } from "../(Componant)/CartContext";
import { OurProducts as ourProductsList } from "../(Componant)/productsData";

const categories = [
  "Food & Drinks",
  "Vegetables",
  "Dried Foods",
  "Bread & Cake",
  "Fish & meat",
];

const OurProducts = () => {
  const [activeTab, setActiveTab] = useState(categories[0]);
  const { addToCart } = useCart();

  const filteredProducts = ourProductsList.filter(
    (product) =>
      Array.isArray(product.categories) &&
      product.categories.includes(activeTab)
  );

  return (
    <section className="py-16 bg-white">
      <Container>
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#222222] mb-2">
            Our Products
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm">
            A highly efficient slip-ring scanner for today&apos;s diagnostic requirements.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveTab(category)}
              className={`text-sm sm:text-base font-semibold transition-colors duration-300 cursor-pointer pb-1 ${
                activeTab === category
                  ? "text-[#80B500]"
                  : "text-gray-700 hover:text-[#80B500]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Link href={`/ProductDetailsView?id=${product.id}`} key={product.id} >
              <div
              className="group bg-white transition-all duration-300 animate-fadeIn shadow-md"
            >
              <div className="relative h-[250px] bg-[#CCCCCC] flex items-center justify-center overflow-hidden">
                {product.image && (
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}

                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    aria-label={`Add ${product.title} to cart`}
                    className="w-9 h-9 rounded-full bg-white text-[#80B500] hover:bg-[#80B500] hover:text-white flex items-center justify-center shadow-md transition-colors duration-300 cursor-pointer"
                  >
                    <FaShoppingCart size={14} />
                  </button>

                  <button
                    type="button"
                    title="Add to Wishlist"
                    className="w-9 h-9 rounded-full bg-[#80B500] text-white hover:bg-[#6a9600] flex items-center justify-center shadow-md transition-colors duration-300 cursor-pointer"
                  >
                    <FaRegHeart size={14} />
                  </button>

                  <Link
                    href={`/ProductDetailsView?id=${product.id}`}
                    title="Quick View"
                    className="w-9 h-9 rounded-full bg-white text-[#80B500] hover:bg-[#80B500] hover:text-white flex items-center justify-center shadow-md transition-colors duration-300 cursor-pointer"
                  >
                    <FaSearchPlus size={14} />
                  </Link>
                </div>
              </div>

              <Link
                href={`/ProductDetailsView?id=${product.id}`}
                className="block text-center pt-4 pb-2"
              >
                <h3 className="text-[#222222] font-bold text-sm sm:text-base mb-1 group-hover:text-[#80B500] transition-colors cursor-pointer">
                  {product.title}
                </h3>

                <p className="text-gray-400 text-[10px] tracking-wider uppercase mb-1">
                  {product.tag}
                </p>

                <p className="text-[#80B500] font-bold text-sm">
                  ${product.price}
                </p>
              </Link>
            </div>
            </Link>
            
          ))}
        </div>
      </Container>
    </section>
  );
};

export default OurProducts;