"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "../(Componant)/Container";
import cinnamon from"../../public/Cinnamon.png"
import { useCart } from "../(Componant)/CartContext";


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

const CATEGORIES = [
  { name: "All Categories", count: 24 },
  { name: "Beverages", count: 6 },
  { name: "Fruits & Vegetables", count: 8 },
  { name: "Organic Snacks", count: 4 },
  { name: "Dairy & Juice", count: 6 },
];

const COLORS = [
  { name: "Green", hex: "#80B500" },
  { name: "Red", hex: "#EF4444" },
  { name: "Yellow", hex: "#EAB308" },
  { name: "Blue", hex: "#3B82F6" },
  { name: "Purple", hex: "#A855F7" },
];

const TAGS = ["Organic", "Fresh", "Juice", "Fruits", "Healthy", "Vegan"];

const shopListProducts = {
  1: [
    {
      id: 1,
      title: "Dragon Fruit Vietnam",
      price: 19.0,
      rating: 5,
      reviewsCount: 24,
      category: "Fruits & Vegetables",
      color: "Red",
      tag: "Fruits",
      description:
        "Freshly harvested organic dragon fruit rich in antioxidants, vitamins, and natural sweetness.",
      image: null,
    },
    {
      id: 2,
      title: "Fresh Package Juice",
      price: 15.0,
      rating: 5,
      reviewsCount: 19,
      category: "Beverages",
      color: "Yellow",
      tag: "Juice",
      description:
        "Cold-pressed pure fruit juice prepared without artificial preservatives or added sugar.",
      image: null,
    },
    {
      id: 3,
      title: "Fresh Vegetables",
      price: 12.0,
      rating: 4,
      reviewsCount: 16,
      category: "Fruits & Vegetables",
      color: "Green",
      tag: "Organic",
      description:
        "Farm-fresh seasonal green vegetables picked daily for crisp texture and nutrients.",
      image: null,
    },
    {
      id: 4,
      title: "Yellow Appels Juice",
      price: 18.0,
      rating: 5,
      reviewsCount: 22,
      category: "Dairy & Juice",
      color: "Yellow",
      tag: "Healthy",
      description:
        "Smooth and refreshing golden apple blend ideal for daily hydration and energy.",
      image: null,
    },
    {
      id: 5,
      title: "Desi Bedana Group",
      price: 21.0,
      rating: 5,
      reviewsCount: 28,
      category: "Organic Snacks",
      color: "Red",
      tag: "Vegan",
      description:
        "Handpicked sweet and tangy pomegranate pack with natural flavor and high nutrition.",
      image: null,
    },
  ],
  2: [
    {
      id: 6,
      title: "Juicy Orange Pack",
      price: 17.0,
      rating: 5,
      reviewsCount: 20,
      category: "Fruits & Vegetables",
      color: "Yellow",
      tag: "Fresh",
      description:
        "Sun-ripened oranges packed with vitamin C for fresh snacking and morning juice.",
      image: null,
    },
    {
      id: 7,
      title: "Green Detox Smoothie",
      price: 16.0,
      rating: 4,
      reviewsCount: 14,
      category: "Beverages",
      color: "Green",
      tag: "Vegan",
      description:
        "Balanced blend of leafy greens and citrus notes crafted for a light daily boost.",
      image: null,
    },
    {
      id: 8,
      title: "Berry Harvest Mix",
      price: 23.0,
      rating: 5,
      reviewsCount: 25,
      category: "Organic Snacks",
      color: "Purple",
      tag: "Healthy",
      description:
        "Assorted berries and dried fruit bites great for quick snacks and breakfast bowls.",
      image: null,
    },
  ],
  3: [
    {
      id: 9,
      title: "Pure Mango Nectar",
      price: 14.0,
      rating: 5,
      reviewsCount: 30,
      category: "Dairy & Juice",
      color: "Yellow",
      tag: "Organic",
      description:
        "Rich orchard mango nectar with smooth texture and authentic tropical aroma.",
      image: null,
    },
    {
      id: 10,
      title: "Garden Herb Basket",
      price: 13.0,
      rating: 4,
      reviewsCount: 11,
      category: "Fruits & Vegetables",
      color: "Blue",
      tag: "Organic",
      description:
        "Aromatic culinary greens and fresh produce sourced directly from local growers.",
      image: null,
    },
  ],
};

const ShopListSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [maxPrice, setMaxPrice] = useState(30);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [perPage, setPerPage] = useState(5);
  const [sortBy, setSortBy] = useState("best-match");
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = 3;
  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  const hasActiveFilters =
    selectedCategory !== "All Categories" ||
    selectedColor !== "" ||
    selectedTag !== "" ||
    searchQuery.trim() !== "" ||
    maxPrice < 30;

  const filteredProducts = useMemo(() => {
    const baseList = hasActiveFilters
      ? Object.values(shopListProducts).flat()
      : shopListProducts[safePage] || [];

    const q = searchQuery.trim().toLowerCase();

    const matched = baseList.filter((item) => {
      const categoryOk =
        selectedCategory === "All Categories" ||
        item.category === selectedCategory;
      const priceOk = item.price <= maxPrice;
      const colorOk = !selectedColor || item.color === selectedColor;
      const tagOk = !selectedTag || item.tag === selectedTag;
      const searchOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);

      return categoryOk && priceOk && colorOk && tagOk && searchOk;
    });

    if (sortBy === "price-low") {
      return [...matched].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-high") {
      return [...matched].sort((a, b) => b.price - a.price);
    }
    return matched;
  }, [
    hasActiveFilters,
    safePage,
    searchQuery,
    selectedCategory,
    maxPrice,
    selectedColor,
    selectedTag,
    sortBy,
  ]);

  const visibleProducts = useMemo(() => {
    return filteredProducts.slice(0, perPage);
  }, [filteredProducts, perPage]);

  const resetFilters = () => {
    setSelectedCategory("All Categories");
    setMaxPrice(30);
    setSelectedColor("");
    setSelectedTag("");
    setSearchQuery("");
    setCurrentPage(1);
  };


  const { addToCart, lastAddedTitle } = useCart();


  return (
    <>
    <div className='bg-[#F2F2F3] p-40 relative'>
        <Container>
          <h3 className='text-[55px] font-bold text-black'>Shop</h3>
          <p className='text-[18px] text-black gap-x-2'><Link href={"/"}>Home</Link> &gt; Pages &gt; Shop List</p>
          <Image
          src={cinnamon}
          alt='cinnamon'
          className=' absolute bottom-0 left-0'
          />
        </Container>
    </div>
    <section className="w-full py-14 md:py-20 bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sidebar (4 cols) */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Product Categories */}
            <div className="border border-gray-200 rounded-xs p-5">
              <h3 className="text-base font-bold text-[#222222] pb-3 mb-4 border-b border-gray-100">
                Product Categories
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat.name;
                  return (
                    <li key={cat.name}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCategory(cat.name);
                          setCurrentPage(1);
                        }}
                        className={`w-full flex items-center justify-between text-left transition-colors cursor-pointer ${
                          active
                            ? "text-[#80B500] font-semibold"
                            : "text-[#647589] hover:text-[#80B500]"
                        }`}
                      >
                        <span>{cat.name}</span>
                        <span className="text-xs text-[#647589]">
                          ({cat.count})
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Price Filter */}
            <div className="border border-gray-200 rounded-xs p-5">
              <h3 className="text-base font-bold text-[#222222] pb-3 mb-4 border-b border-gray-100">
                Price Filter
              </h3>
              <input
                type="range"
                min={5}
                max={30}
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(Number(e.target.value));
                  setCurrentPage(1);
                }}
                aria-label="Filter by maximum price"
                className="w-full accent-[#80B500] cursor-pointer"
              />
              <div className="flex items-center justify-between text-xs text-[#647589] mt-2">
                <span>Price: $5</span>
                <span className="font-semibold text-[#222222]">
                  Up to ${maxPrice}
                </span>
              </div>
            </div>

            {/* Filter By Color */}
            <div className="border border-gray-200 rounded-xs p-5">
              <h3 className="text-base font-bold text-[#222222] pb-3 mb-4 border-b border-gray-100">
                Filter By Color
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                {COLORS.map((c) => {
                  const active = selectedColor === c.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => {
                        setSelectedColor(active ? "" : c.name);
                        setCurrentPage(1);
                      }}
                      aria-label={`Filter by color ${c.name}`}
                      title={c.name}
                      style={{ backgroundColor: c.hex }}
                      className={`w-6 h-6 rounded-full transition-transform cursor-pointer ${
                        active ? "ring-2 ring-offset-2 ring-[#222222] scale-110" : ""
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Related Tags */}
            <div className="border border-gray-200 rounded-xs p-5">
              <h3 className="text-base font-bold text-[#222222] pb-3 mb-4 border-b border-gray-100">
                Related Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {TAGS.map((tag) => {
                  const active = selectedTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        setSelectedTag(active ? "" : tag);
                        setCurrentPage(1);
                      }}
                      className={`px-3 py-1.5 text-xs rounded-xs border transition-colors cursor-pointer ${
                        active
                          ? "bg-[#80B500] text-white border-[#80B500]"
                          : "border-gray-200 text-[#647589] hover:border-[#80B500] hover:text-[#80B500]"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Right Main Content (8 cols) */}
          <div className="lg:col-span-8">
            {/* Top Toolbar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#222222]">
                  Organic Fresh Food Fresh Juices
                </h2>
                <p className="text-xs text-[#647589] mt-1">
                  About {visibleProducts.length} results (0.62 seconds)
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {/* Per Page */}
                <select
                  value={perPage}
                  onChange={(e) => {
                    setPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  aria-label="Products per page"
                  className="border border-gray-200 rounded-xs px-2.5 py-2 text-xs text-[#222222] bg-white focus:outline-none focus:border-[#80B500]"
                >
                  <option value={5}>5 / page</option>
                  <option value={8}>8 / page</option>
                  <option value={12}>12 / page</option>
                </select>

                {/* Sort By */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                  className="border border-gray-200 rounded-xs px-2.5 py-2 text-xs text-[#222222] bg-white focus:outline-none focus:border-[#80B500]"
                >
                  <option value="best-match">Sort By</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>

                {/* Grid Link & Active List Button */}
                <Link
                  href="/Shop"
                  aria-label="Grid View"
                  className="w-8 h-8 flex items-center justify-center rounded-xs border border-gray-200 text-[#647589] hover:text-[#80B500] transition-colors"
                >
                  <FaThLarge className="text-xs" />
                </Link>
                <button
                  type="button"
                  aria-label="List View"
                  className="w-8 h-8 flex items-center justify-center rounded-xs bg-[#222222] text-white cursor-pointer"
                >
                  <FaBars className="text-xs" />
                </button>

                {/* Search Box */}
                <div className="flex items-center border border-gray-200 rounded-xs overflow-hidden">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Search"
                    className="px-3 py-2 text-xs text-[#222222] w-32 sm:w-36 focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Search"
                    className="bg-[#80B500] hover:bg-[#0A472E] text-white px-3 py-2.5 transition-colors cursor-pointer"
                  >
                    <FaSearch className="text-xs" />
                  </button>
                </div>
              </div>
            </div>

            {/* Product List Cards */}
            {visibleProducts.length === 0 ? (
              <div className="border border-gray-200 rounded-xs p-10 text-center space-y-3">
                <p className="text-sm text-[#647589]">
                  No products match your current filter.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="bg-[#80B500] hover:bg-[#0A472E] text-white text-xs font-semibold px-5 py-2.5 rounded-xs transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                {visibleProducts.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row items-stretch border border-gray-200 rounded-xs p-4 sm:p-5 gap-5 hover:border-[#80B500]/60 transition-colors"
                  >
                    {/* Left Image Placeholder */}
                    <div className="w-full sm:w-44 h-44 sm:h-auto shrink-0 bg-[#D9D9D9] rounded-xs relative overflow-hidden flex items-center justify-center">
                      {item.image && (
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>

                    {/* Right Details */}
                    <div className="flex-1 flex flex-col justify-between text-left">
                      <div>
                        <h3 className="text-lg font-bold text-[#222222] hover:text-[#80B500] transition-colors">
                          {item.title}
                        </h3>

                        <div className="flex items-center gap-3 mt-1.5">
                          <span className="text-sm font-bold text-[#80B500]">
                            ${item.price.toFixed(2)}
                          </span>
                          <div className="flex items-center gap-0.5 text-xs">
                            {Array.from({ length: 5 }).map((_, idx) => (
                              <FaStar
                                key={idx}
                                className={
                                  idx < item.rating
                                    ? "text-amber-400"
                                    : "text-gray-200"
                                }
                              />
                            ))}
                            <span className="text-[11px] text-[#647589] ml-1">
                              ({item.reviewsCount})
                            </span>
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-[#647589] mt-2.5 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2.5 mt-4 pt-3 border-t border-gray-100">
                        <button
                          type="button"
                          onClick={() => addToCart(item)}
                          aria-label={`Add ${item.title} to cart`}
                          className="inline-flex items-center gap-1.5 bg-[#80B500] hover:bg-[#0A472E] text-white text-xs font-semibold px-3.5 py-2 rounded-xs transition-colors cursor-pointer"
                        >
                          <FaShoppingCart className="text-[11px]" />
                          <span>Add to Cart</span>
                        </button>
                        <button
                          type="button"
                          aria-label={`Add ${item.title} to wishlist`}
                          className="w-8 h-8 rounded-xs border border-gray-200 text-[#647589] hover:text-[#80B500] hover:border-[#80B500] flex items-center justify-center text-xs transition-colors cursor-pointer"
                        >
                          <FaRegHeart />
                        </button>
                        <button
                          type="button"
                          aria-label={`Quick view ${item.title}`}
                          className="w-8 h-8 rounded-xs border border-gray-200 text-[#647589] hover:text-[#80B500] hover:border-[#80B500] flex items-center justify-center text-xs transition-colors cursor-pointer"
                        >
                          <FaSearch />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination (1 2 3) */}
            <div className="flex items-center justify-center gap-3 mt-12">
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
          </div>
        </div>
      </Container>
    </section>
    </>
  );
};

export default ShopListSection;