"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "./Container";
import { useCart } from "./CartContext";
import {
  FaStar,
  FaChevronLeft,
  FaChevronRight,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaCheck,
} from "react-icons/fa";

const COLOR_OPTIONS = [
  { name: "Orange", className: "bg-[#F99A29]" },
  { name: "Aqua Green", className: "bg-[#05DEE6]" },
  { name: "Purple", className: "bg-[#C437FF]" },
  { name: "Green", className: "bg-[#80B500]" },
];

const TABS = ["Description", "Additional info", "Reviews", "Video"];

export default function ProductDetailsView({ product }) {
  const { addToCart } = useCart();

  const galleryImages =
    Array.isArray(product?.gallery) && product.gallery.length > 0
      ? product.gallery
      : [product?.image || null, null, null];

  const [activeThumb, setActiveThumb] = useState(0);
  const [selectedColor, setSelectedColor] = useState(COLOR_OPTIONS[0].name);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("Description");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    setActiveThumb(0);
    setQuantity(1);
    setFeedback("");
  }, [product?.id]);

  if (!product) {
    return (
      <section className="w-full py-20 bg-white text-center">
        <Container>
          <p className="text-sm text-[#647589] mb-4">
            No product selected.
          </p>
          <Link
            href="/Shop"
            className="inline-block bg-[#80B500] hover:bg-[#0A472E] text-white text-xs font-semibold px-5 py-2.5 rounded-xs transition-colors"
          >
            Browse Shop
          </Link>
        </Container>
      </section>
    );
  }

  const currentImage = galleryImages[activeThumb] || product.image || null;
  const ratingValue = Number(product.rating || 5);
  const reviewsCount = Number(product.reviewsCount || 24);
  const categoryText = Array.isArray(product.categories)
    ? product.categories.join(", ")
    : product.category || "Organic, Fresh, Vegetable";
  const tagText = product.tag || "Fresh, Organic, Natural";

  const handlePrevThumb = () => {
    setActiveThumb((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const handleNextThumb = () => {
    setActiveThumb((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  const handleAddToCartClick = () => {
    const itemToAdd = {
      ...product,
      selectedColor,
      image: currentImage || product.image || null,
    };

    for (let i = 0; i < quantity; i++) {
      addToCart(itemToAdd);
    }

    setFeedback(`${quantity} × ${product.title} added to cart.`);
  };

  return (
    <div className="w-full bg-white">
      {/* Upper Product Details Block */}
      <section className="w-full py-14 md:py-20 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Main Box + 3 Thumbnails (6 cols) */}
            <div className="lg:col-span-6 space-y-4">
              {/* Main Preview Box */}
              <div className="w-full aspect-square bg-[#D9D9D9] rounded-xs relative overflow-hidden flex items-center justify-center">
                {currentImage && (
                  <Image
                    src={currentImage}
                    alt={product.title}
                    fill
                    className="object-cover"
                  />
                )}

                <button
                  type="button"
                  onClick={handlePrevThumb}
                  aria-label="Previous image"
                  className="absolute left-3 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-[#80B500] text-[#222222] hover:text-white flex items-center justify-center text-xs shadow-xs transition-colors cursor-pointer"
                >
                  <FaChevronLeft />
                </button>

                <button
                  type="button"
                  onClick={handleNextThumb}
                  aria-label="Next image"
                  className="absolute right-3 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-[#80B500] text-[#222222] hover:text-white flex items-center justify-center text-xs shadow-xs transition-colors cursor-pointer"
                >
                  <FaChevronRight />
                </button>
              </div>

              {/* 3 Thumbnail Boxes */}
              <div className="grid grid-cols-3 gap-4">
                {galleryImages.slice(0, 3).map((imgSrc, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveThumb(idx)}
                    aria-label={`Product thumbnail ${idx + 1}`}
                    className={`aspect-square bg-[#D9D9D9] rounded-xs relative overflow-hidden border-2 transition-colors cursor-pointer ${
                      activeThumb === idx
                        ? "border-[#80B500]"
                        : "border-transparent hover:border-gray-300"
                    }`}
                  >
                    {imgSrc && (
                      <Image
                        src={imgSrc}
                        alt={`${product.title} view ${idx + 1}`}
                        fill
                        className="object-cover"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Title, Price, Rating, Color, Meta, Add To Cart (6 cols) */}
            <div className="lg:col-span-6 text-left space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h1 className="text-2xl sm:text-3xl font-bold text-[#222222]">
                  {product.title}
                </h1>
                <span className="text-xl sm:text-2xl font-bold text-[#222222]">
                  ${Number(product.price || 0).toFixed(2)}
                </span>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 text-xs">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <FaStar
                    key={idx}
                    className={
                      idx < ratingValue ? "text-amber-400" : "text-gray-200"
                    }
                  />
                ))}
                <span className="text-[#647589] ml-1">({reviewsCount})</span>
              </div>

              {/* Short Summary */}
              <p className="text-[16px] sm:text-sm text-[#666E77] leading-relaxed">
                {product.description ||
                  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod temp incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip commodo"}
              </p>

              {/* Color Dots */}
              <div className="flex items-center gap-3 pt-1">
                <span className="text-[15px] font-bold text-[#222222]">Color:</span>
                <div className="flex items-center gap-2">
                  {COLOR_OPTIONS.map((c) => {
                    const isSelected = selectedColor === c.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColor(c.name)}
                        aria-label={`Select color ${c.name}`}
                        className={`w-4 h-4 rounded-full ${c.className} transition-transform cursor-pointer ${
                          isSelected
                            ? "ring-2 ring-offset-2 ring-[#80B500] scale-110"
                            : "opacity-80 hover:opacity-100"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Quantity + Full-width Add To Cart Button */}
              <div className="pt-3 space-y-3">
                <div className="inline-flex items-center border border-gray-200 rounded-xs">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-1.5 text-xs font-bold text-[#222222] hover:text-[#80B500] cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-3.5 py-1.5 text-xs font-semibold text-[#222222]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-1.5 text-xs font-bold text-[#222222] hover:text-[#80B500] cursor-pointer"
                  >
                    +
                  </button>
                </div>

                {/* Categories / Tags / Share */}
                <div className="space-y-4 pt-2 border-t border-gray-100 text-[15px]">
                <p>
                  <span className="font-bold text-[#222222]">Categories: </span>
                  <span className="text-[#647589]">{categoryText}</span>
                </p>
                <p>
                  <span className="font-bold text-[#222222]">Tags: </span>
                  <span className="text-[#647589]">{tagText}</span>
                </p>
                <div className="flex items-center gap-2.5 pt-0.5">
                  <span className="font-bold text-[#222222]">Share:</span>
                  <a
                    href="#share-fb"
                    aria-label="Share on Facebook"
                    className="text-[#647589] hover:text-[#80B500] transition-colors"
                  >
                    <FaFacebookF />
                  </a>
                  <a
                    href="#share-tw"
                    aria-label="Share on Twitter"
                    className="text-[#647589] hover:text-[#80B500] transition-colors"
                  >
                    <FaTwitter />
                  </a>
                  <a
                    href="#share-ig"
                    aria-label="Share on Instagram"
                    className="text-[#647589] hover:text-[#80B500] transition-colors"
                  >
                    <FaInstagram />
                  </a>
                </div>
                </div>
              {/* Add to cart */}
                <button
                  type="button"
                  onClick={handleAddToCartClick}
                  className="w-full bg-[#80B500] hover:bg-[#0A472E] text-white text-xs sm:text-sm font-semibold py-3 rounded-xs transition-colors cursor-pointer"
                >
                  Add To Cart
                </button>

                {feedback && (
                  <p className="text-xs font-medium text-[#80B500]">
                    {feedback}
                  </p>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Lower Tabs Section: Description / Additional info / Reviews / Video */}
      <section className="w-full pb-16 md:pb-24 bg-[#F9F8FE]">
        <Container>
          {/* Tab Headers */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 border-b border-gray-200 mb-6">
            {TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? "border-[#80B500] text-[#80B500]"
                      : "border-transparent text-[#222222] hover:text-[#80B500]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Tab Content Box */}
          <div className="border border-gray-200 rounded-xs p-6 sm:p-8 text-left bg-white">
            {activeTab === "Description" && (
              <div className="space-y-4">
                <h2 className="text-base sm:text-lg font-bold text-[#222222]">
                  Viverra a consectetur
                </h2>
                <p className="text-xs sm:text-sm text-[#647589] leading-relaxed">
                  {product.longDescription ||
                    "Our organic produce is carefully selected, cleaned, and packed to preserve natural freshness, nutrients, and authentic flavor from harvest to your table."}
                </p>

                <div className="pt-2 space-y-2">
                  <h3 className="text-sm font-bold text-[#222222]">
                    More Details
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#647589]">
                    <li className="flex items-center gap-2">
                      <FaCheck className="text-[#80B500] text-xs shrink-0" />
                      <span>100% organic quality checked before dispatch</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <FaCheck className="text-[#80B500] text-xs shrink-0" />
                      <span>Freshly packed to maintain crispness and aroma</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <FaCheck className="text-[#80B500] text-xs shrink-0" />
                      <span>Suitable for daily meals, salads, and healthy snacks</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "Additional info" && (
              <div className="space-y-3 text-xs sm:text-sm text-[#647589]">
                <h2 className="text-base sm:text-lg font-bold text-[#222222]">
                  Additional Information
                </h2>
                <p>
                  <strong className="text-[#222222]">Selected Variant:</strong>{" "}
                  {selectedColor}
                </p>
                <p>
                  <strong className="text-[#222222]">Categories:</strong>{" "}
                  {categoryText}
                </p>
                <p>
                  <strong className="text-[#222222]">Storage:</strong> Store in a
                  cool, dry place or refrigerate for extended freshness.
                </p>
              </div>
            )}

            {activeTab === "Reviews" && (
              <div className="space-y-3 text-xs sm:text-sm text-[#647589]">
                <h2 className="text-base sm:text-lg font-bold text-[#222222]">
                  Customer Reviews ({reviewsCount})
                </h2>
                <p>
                  Fresh quality, accurate weight, and prompt delivery. Great
                  addition to weekly grocery shopping.
                </p>
              </div>
            )}

            {activeTab === "Video" && (
              <div className="space-y-3">
                <h2 className="text-base sm:text-lg font-bold text-[#222222]">
                  Product Showcase Video
                </h2>
                <div className="w-full h-56 sm:h-72 bg-[#D9D9D9] rounded-xs flex items-center justify-center text-xs sm:text-sm text-[#647589]">
                  Product preview video placeholder
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>
    </div>
  );
}