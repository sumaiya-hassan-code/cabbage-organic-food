"use client";
import React, { useMemo, useState } from "react";
import Image from "next/image";
import Container from "../../(Componant)/Container";
import {
  FaStar,
  FaSearch,
  FaThLarge,
  FaBars,
  FaShoppingCart,
  FaRegHeart,
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";

const initialProducts = {
  1: [
    { id: 1, title: "Juicy Orange Pack", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 2, title: "syzygium malacce", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 3, title: "Dried Fruit Mix", price: 19.0, rating: 5, reviewsCount: 24, discount: "-29%", image: null },
    { id: 4, title: "Brown Apples", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 5, title: "Dried Fruit Mix", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 6, title: "Yellow Banana", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 7, title: "Dragon Fruits", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 8, title: "Yellow papyaa", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 9, title: "Green Vegetables", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 10, title: "Kamranga Moric", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 11, title: "Dragon Fruits", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 12, title: "Fresh Orange", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
  ],
  2: [
    { id: 13, title: "Juicy Orange Pack", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 14, title: "syzygium malacce", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 15, title: "Dried Fruit Mix", price: 19.0, rating: 5, reviewsCount: 24, discount: "-29%", image: null },
    { id: 16, title: "Brown Apples", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 17, title: "Dried Fruit Mix", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 18, title: "Yellow Banana", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 19, title: "Dragon Fruits", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 20, title: "Yellow papyaa", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 21, title: "Green Vegetables", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 22, title: "Kamranga Moric", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 23, title: "Dragon Fruits", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 24, title: "Fresh Orange", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
  ],
  3: [
    { id: 25, title: "Juicy Orange Pack", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 26, title: "syzygium malacce", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 27, title: "Dried Fruit Mix", price: 19.0, rating: 5, reviewsCount: 24, discount: "-29%", image: null },
    { id: 28, title: "Brown Apples", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 29, title: "Dried Fruit Mix", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 30, title: "Yellow Banana", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 31, title: "Dragon Fruits", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 32, title: "Yellow papyaa", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 33, title: "Green Vegetables", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 34, title: "Kamranga Moric", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 35, title: "Dragon Fruits", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
    { id: 36, title: "Fresh Orange", price: 19.0, rating: 5, reviewsCount: 24, discount: null, image: null },
  ],
};

const ShopSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [perPage, setPerPage] = useState(12);
  const [sortBy, setSortBy] = useState("best-match");
  const [viewMode, setViewMode] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);

  const pageKeys = Object.keys(initialProducts);
  const totalPages = pageKeys.length; 
  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  const filteredAndSortedProducts = useMemo(() => {
    const trimmedQuery = searchQuery.trim().toLowerCase();

    const sourceList = trimmedQuery
      ? Object.values(initialProducts).flat()
      : initialProducts[safePage] || [];

    const filtered = sourceList.filter((item) =>
      item.title.toLowerCase().includes(trimmedQuery)
    );

    if (sortBy === "price-low") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-high") {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return filtered;
  }, [searchQuery, sortBy, safePage]);

  const visibleProducts = useMemo(() => {
    return filteredAndSortedProducts.slice(0, perPage);
  }, [filteredAndSortedProducts, perPage]);

  return (
    <div className="w-full bg-white">
      {/* 2. Shop Toolbar & Product Grid */}
      <section className="w-full py-16 md:py-24">
        <Container>
          {/* Top Bar: Title + Controls */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-10">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#222222]">
                Organic Fresh Food Fresh Juices
              </h2>
              <p className="text-xs text-[#647589] mt-1">
                About {visibleProducts.length} results (0.62 seconds)
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Per Page Select */}
              <div className="flex items-center gap-1.5 text-xs text-[#647589]">
                <span>Per Page:</span>
                <select
                  value={perPage}
                  onChange={(e) => {
                    setPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  aria-label="Products per page"
                  className="border border-gray-200 rounded-xs px-2.5 py-2 text-xs text-[#222222] bg-white focus:outline-none focus:border-[#80B500]"
                >
                  <option value={12}>12</option>
                  <option value={8}>8</option>
                  <option value={4}>4</option>
                </select>
              </div>

              {/* Sort By Select */}
              <div className="flex items-center gap-1.5 text-xs text-[#647589]">
                <span>Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                  className="border border-gray-200 rounded-xs px-2.5 py-2 text-xs text-[#222222] bg-white focus:outline-none focus:border-[#80B500]"
                >
                  <option value="best-match">Best Match</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>

              {/* Grid / List View Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid View"
                  className={`w-8 h-8 flex items-center justify-center rounded-xs transition-colors cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-[#222222] text-white"
                      : "border border-gray-200 text-[#647589] hover:text-[#80B500]"
                  }`}
                >
                  <FaThLarge className="text-xs" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  aria-label="List View"
                  className={`w-8 h-8 flex items-center justify-center rounded-xs transition-colors cursor-pointer ${
                    viewMode === "list"
                      ? "bg-[#222222] text-white"
                      : "border border-gray-200 text-[#647589] hover:text-[#80B500]"
                  }`}
                >
                  <FaBars className="text-xs" />
                </button>
              </div>

              {/* Search Input */}
              <div className="flex items-center border border-gray-200 rounded-xs overflow-hidden">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search"
                  className="px-3 py-2 text-xs text-[#222222] w-36 sm:w-44 focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Search products"
                  className="bg-[#80B500] hover:bg-[#0A472E] text-white px-3 py-2.5 transition-colors cursor-pointer"
                >
                  <FaSearch className="text-xs" />
                </button>
              </div>
            </div>
          </div>

          {/* Product Grid / List */}
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                : "grid grid-cols-1 gap-4"
            }
          >
            {visibleProducts.map((item) => (
              <div
                key={item.id}
                className={`group ${
                  viewMode === "grid"
                    ? "flex flex-col items-center text-center"
                    : "flex flex-col sm:flex-row items-center gap-6 border border-gray-100 p-4 rounded-xs"
                }`}
              >
                {/* Image Box */}
                <div
                  className={`${
                    viewMode === "grid"
                      ? "w-full aspect-square mb-3"
                      : "w-32 h-32 shrink-0"
                  } bg-[#D9D9D9] rounded-xs relative overflow-hidden flex items-center justify-center`}
                >
                  {item.discount && (
                    <span className="absolute top-2.5 right-2.5 z-10 bg-[#80B500] text-white text-[10px] font-semibold px-2 py-0.5 rounded-xs">
                      {item.discount}
                    </span>
                  )}

                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  )}

                  {/* Hover / Action Icons (Cart, Wishlist, Search) */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Add ${item.title} to cart`}
                      className="w-8 h-8 rounded-full bg-[#80B500] text-white flex items-center justify-center text-xs shadow-sm hover:bg-[#0A472E] transition-colors cursor-pointer"
                    >
                      <FaShoppingCart />
                    </button>
                    <button
                      type="button"
                      aria-label={`Add ${item.title} to wishlist`}
                      className="w-8 h-8 rounded-full bg-white text-[#222222] flex items-center justify-center text-xs shadow-sm hover:bg-[#80B500] hover:text-white transition-colors cursor-pointer"
                    >
                      <FaRegHeart />
                    </button>
                    <button
                      type="button"
                      aria-label={`Quick view ${item.title}`}
                      className="w-8 h-8 rounded-full bg-white text-[#222222] flex items-center justify-center text-xs shadow-sm hover:bg-[#80B500] hover:text-white transition-colors cursor-pointer"
                    >
                      <FaSearch />
                    </button>
                  </div>
                </div>

                {/* Product Details */}
                <div className={viewMode === "list" ? "text-left flex-1" : ""}>
                  {/* Star Rating */}
                  <div
                    className={`flex items-center gap-0.5 text-xs mb-1 ${
                      viewMode === "grid" ? "justify-center" : "justify-start"
                    }`}
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <FaStar
                        key={idx}
                        className={
                          idx < item.rating ? "text-amber-400" : "text-gray-200"
                        }
                      />
                    ))}
                    <span className="text-[11px] text-[#647589] ml-1">
                      ({item.reviewsCount})
                    </span>
                  </div>

                  {/* Title & Price */}
                  <h3 className="text-sm font-semibold text-[#222222] group-hover:text-[#80B500] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs font-bold text-[#222222] mt-1">
                    ${item.price.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Bar */}
          <div className="flex items-center justify-center gap-3 mt-14">
            <button
              type="button"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              aria-label="Previous page"
              className="text-xs text-[#647589] hover:text-[#80B500] p-2 transition-colors cursor-pointer"
            >
              <FaArrowLeft />
            </button>

            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNumber = idx + 1;
              return (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => setCurrentPage(pageNumber)}
                  className={`w-8 h-8 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    safePage === pageNumber
                      ? "bg-[#80B500] text-white"
                      : "text-[#647589] hover:bg-gray-100"
                  }`}
                >
                  {pageNumber}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() =>
                setCurrentPage((prev) => Math.min(totalPages, prev + 1))
              }
              aria-label="Next page"
              className="text-xs text-[#647589] hover:text-[#80B500] p-2 transition-colors cursor-pointer"
            >
              <FaArrowRight />
            </button>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default ShopSection;