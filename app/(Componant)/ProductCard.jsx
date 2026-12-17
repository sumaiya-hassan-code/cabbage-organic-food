"use client";
import React from "react";
import Image from "next/image";
import { FaStar, FaShoppingCart, FaRegHeart, FaSearchPlus } from "react-icons/fa";
import { useCart } from "./CartContext";
import Link from "next/link";

const ProductCard = ({ product }) => {

  const {addToCart} = useCart();

  return (
    <Link href={`/ProductDetailsView?id=${product.id}`}>
    <div className="group border border-gray-200 rounded-md shadow-xl p-2 hover:border-[#80B500] transition-all duration-300 bg-white overflow-hidden">
      <div className="relative w-full h-[231px] bg-[#E5E5E5] flex items-center justify-center rounded-md overflow-hidden">
        {product.image && (
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-cover h-2/3 w-21/22 rounded-md group-hover:scale-105 transition-transform duration-300"
          />
        )}

        <div className="absolute inset-0 bg-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
          onClick={() => addToCart(product)}
            title="Add to Cart"
            className="w-10 h-10 rounded-full bg-white text-[#80B500] hover:bg-[#80B500] hover:text-white flex items-center justify-center shadow-md transition-colors duration-300 cursor-pointer"
          >
            <FaShoppingCart size={15} />
          </button>

          <button
            title="Add to Wishlist"
            className="w-10 h-10 rounded-full bg-[#80B500] text-white hover:bg-[#6a9600] flex items-center justify-center shadow-md transition-colors duration-300 cursor-pointer"
          >
            <FaRegHeart size={15} />
          </button>

          <button
            title="Quick View"
            className="w-10 h-10 rounded-full bg-white text-[#80B500] hover:bg-[#80B500] hover:text-white flex items-center justify-center shadow-md transition-colors duration-300 cursor-pointer"
          >
            <FaSearchPlus size={15} />
          </button>
        </div>
      </div>

      <div className="p-4 bg-white">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1 text-xs">
            <FaStar className="text-[#FFB800]" />
            <FaStar className="text-[#FFB800]" />
            <FaStar className="text-[#FFB800]" />
            <FaStar className="text-gray-300" />
            <FaStar className="text-gray-300" />
            <span className="text-[#80B500] font-medium ml-1">
              ({product.reviews})
            </span>
          </div>

          {product.discount && (
            <span className="bg-[#80B500] text-white text-xs font-semibold px-2.5 py-1 rounded-tl-lg rounded-br-lg">
              {product.discount}
            </span>
          )}
        </div>

        <Link 
          href={`/ProductDetailsView?id=${product.id}`}
          className="text-gray-800 font-bold text-base mb-1.5 hover:text-[#80B500] transition-colors cursor-pointer">
          {product.title}
        </Link>

        <div className="flex items-center gap-2 text-sm font-bold">
          <span className="text-gray-900">${product.price}</span>
          {product.oldPrice && (
            <span className="text-[#80B500] line-through text-xs font-semibold">
              ${product.oldPrice}
            </span>
          )}
        </div>
      </div>
    </div>
    </Link>
  );
};

export default ProductCard;