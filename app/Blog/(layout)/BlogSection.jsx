"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "../../(Componant)/Container";
import { FaSearch,FaCalendarAlt,FaRegComments,FaPlay,FaFacebookF,FaTwitter,FaInstagram,FaLinkedinIn,FaArrowLeft,FaArrowRight,FaStar} from "react-icons/fa";
import { FaGooglePlusG } from "react-icons/fa";

const BLOG_CATEGORIES = [
  { name: "Vegetables", count: 14 },
  { name: "Herbel Medicine", count: 21 },
  { name: "Olive Oil massage", count: 17 },
  { name: "Fishes & meats ", count: 265 },
  { name: "Organic Foods ", count: 9 },
];

const BLOG_POSTS = [
  {
    id: 1,
    title: "How Organic Vegetables Support Everyday Immunity and Wellness",
    date: "Dec 10, 2026",
    comments: 14,
    category: "Vegetables",
    excerpt:"Locally grown seasonal produce retains higher natural nutrients and flavor while supporting sustainable farming practices in your community.",
    hasVideo: false,
    image: null,
  },
  {
    id: 2,
    title: "Cold-Pressed Fruit Juices vs Packaged Drinks: What Makes the Difference",
    date: "Dec 06, 2026",
    comments: 9,
    category: "Herbel Medicine",
    excerpt:
    "Discover how gentle cold-pressing preserves natural enzymes, vitamins, and crisp orchard taste without added preservatives.",
    hasVideo: false,
    image: null,
  },
  {
    id: 3,
    title: "Inside Our Farm-to-Table Harvest Process for Fresh Greens",
    date: "Dec 02, 2026",
    comments: 21,
    category: "Olive Oil massage",
    excerpt:
      "Take a closer look at how morning-harvested greens are cleaned, packed, and delivered directly to keep every leaf crisp.",
    hasVideo: true,
    image: null,
  },
  {
    id: 4,
    title: "Five Simple Breakfast Bowls Using Seasonal Fruits and Seeds",
    date: "Nov 28, 2026",
    comments: 11,
    category: "Fishes & meats",
    excerpt:
      "Quick, balanced morning recipes combining fresh berries, crunchy seeds, and natural honey for lasting daily energy.",
    hasVideo: false,
    image: null,
  },
];

const categories = [
  { id : 1 , name : "Business"},
  { id : 2 , name : "Healthy"},
  { id : 3 , name : "Organic"},
  { id : 4 , name : "pastas"},
  { id : 5 , name : "Toamtos"},
  { id : 6 , name : "Topics"}
];

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPosts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === "All Categories" ||
        post.category === selectedCategory;
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  const totalPages = 3;

  return (
    <div className="w-full bg-white">
      {/* Main Blog Content + Sidebar */}
      <section className="w-full py-16 md:py-24 bg-[#FAFAFA]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Blog Post Cards (8 cols) */}
            <div className="lg:col-span-8 space-y-8">
              {filteredPosts.length === 0 ? (
                <div className="bg-white border border-gray-200 rounded-xs p-10 text-center space-y-3">
                  <p className="text-sm text-[#647589]">
                    No blog posts found matching your search.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedCategory("All Categories");
                    }}
                    className="bg-[#80B500] hover:bg-[#0A472E] text-white text-xs font-semibold px-5 py-2.5 rounded-xs transition-colors cursor-pointer"
                  >
                    Reset Filter
                  </button>
                </div>
              ) : (
                filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-white border border-gray-200 rounded-xs overflow-hidden shadow-xs"
                  >
                    {/* Thumbnail / Video Cover */}
                    <div className="w-full h-64 sm:h-80 bg-[#D9D9D9] relative flex items-center justify-center overflow-hidden">
                      {post.image && (
                        <Image alt="{post.title}" className="object-cover" fill src="{post.image}"/>
                      )}

                      {post.hasVideo && (
                        <button
                          type="button"
                          aria-label="Play video"
                          className="relative z-10 w-14 h-14 rounded-full bg-[#80B500] hover:bg-[#0A472E] text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                        >
                          <FaPlay className="text-sm ml-0.5"/>
                        </button>
                      )}
                    </div>

                    {/* Card Body */}
                    <div className="p-6 sm:p-8 text-left">
                      {/* Meta Bar */}
                      <div className="flex flex-wrap items-center gap-4 text-xs text-[#647589] mb-3">
                        <span className="inline-flex items-center gap-1.5">
                          <FaCalendarAlt className="text-[#80B500]"/>
                          {post.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <FaRegComments className="text-[#80B500]"/>
                          {post.comments} Comments
                        </span>
                        <span className="text-[#80B500] font-medium">
                          {post.category}
                        </span>
                      </div>

                      {/* Title */}
                      <h2 className="text-lg sm:text-xl font-bold text-[#222222] hover:text-[#80B500] transition-colors mb-3">
                        <Link href="/BlogDetails">
                          {post.title}
                        </Link>
                      </h2>

                      {/* Excerpt */}
                      <p className="text-xs sm:text-sm text-[#647589] leading-relaxed mb-4">
                        {post.excerpt}
                      </p>

                      {/* Read More Link */}
                        <Link 
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#80B500] hover:text-[#0A472E] uppercase tracking-wider transition-colors" 
                        href="/BlogDetails">
                        <span>Read More</span>
                        <span>&rarr;</span>
                        </Link>
                    </div>
                  </article>
                ))
              )}

              {/* Pagination */}
              <div className="flex items-center justify-center gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous page"
                  className="text-xs text-[#647589] hover:text-[#80B500] p-2 transition-colors cursor-pointer"
                >
                  <FaArrowLeft/>
                </button>

                {Array.from({ length: totalPages }).map((_, idx) => {
                  const page = idx + 1;
                  return (
                    <button
                      key={page}
                      type="button"
                      onClick={() => setCurrentPage(page)}
                      className={`w-8 h-8 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        currentPage === page
                          ? "bg-[#80B500] text-white"
                          : "text-[#647589] hover:bg-gray-200"
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  aria-label="Next page"
                  className="text-xs text-[#647589] hover:text-[#80B500] p-2 transition-colors cursor-pointer"
                >
                  <FaArrowRight/>
                </button>
              </div>
            </div>

            {/* Right Column: Sidebar Widgets (4 cols) */}
            <aside className="lg:col-span-3 space-y-6">
              {/* 1. Author Card */}
              <div className="bg-white border border-gray-200 rounded-xs p-6 flex flex-col text-center">
                <div className="w-20 h-20 rounded-full bg-[#D9D9D9] mx-auto mb-3" />
                <h3 className="text-base font-bold text-[#222222]">
                  Jehnny Rose
                </h3>
                <p className="text-xs text-[#5C727D] mb-2">
                  Traveller/Photographer
                </p>
                <div className="flex items-center justify-center gap-1 text-amber-400 text-xs mb-3">
                  <FaStar/>
                  <FaStar/>
                  <FaStar/>
                  <FaStar/>
                  <FaStar/>
                </div>
                <p className="text-xs text-[#5C727D] leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur
                  adipisicing elit, sed do eiusmod tempor
                  incididunt ut labore
                </p>
                <div className="flex text-center mx-auto mt-5 items-center gap-2.5">
                  {[
                    { icon: FaFacebookF, label: "Facebook" },
                    { icon: FaTwitter, label: "Twitter" },
                    { icon: FaInstagram, label: "Instagram" },
                    { icon: FaGooglePlusG, label: "GooglePlusG" },
                  ].map(({ icon: Icon, label }) => (
                    <a
                      key={label}
                      href="#follow"
                      aria-label={label}
                      className="w-8 h-8 rounded-full bg-gray-100 hover:bg-[#80B500] text-[#222222] hover:text-white flex items-center justify-center text-xs transition-colors"
                    >
                      <Icon/>
                    </a>
                  ))}
                </div>
              </div>

              {/* 2. Search Widget */}
              <div className="bg-white border border-gray-200 rounded-xs p-6">
                <h3 className="text-[20px] font-bold text-[#222222] mb-4 border-b-2 border-gray-200 relative after:absolute after:h-[2px] after:w-8 after:bg-[#80B500] after:top-2/3 after:right-35">
                  Search
                </h3>
                <div className="flex items-center border border-gray-200 rounded-xs overflow-hidden">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search posts..."
                    className="w-full px-3.5 py-2.5 text-xs text-[#222222] focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Search blog"
                    className="bg-[#80B500] hover:bg-[#0A472E] text-white px-4 py-3 transition-colors cursor-pointer"
                  >
                    <FaSearch className="text-xs"/>
                  </button>
                </div>
              </div>

              {/* 3. Categories Widget */}
              <div className="bg-white border border-gray-200 rounded-xs p-6">
                <h3 className="text-[20px] font-bold text-[#222222] mb-4 border-b-2 border-gray-200 relative after:absolute after:h-[2px] after:w-8 after:bg-[#80B500] after:top-2/3 after:right-25">
                  Categories
                </h3>
                <ul className="space-y-2">
                  {BLOG_CATEGORIES.map((cat) => {
                    const active = selectedCategory === cat.name;
                    return (
                      <li key={cat.name}>
                        <button
                          type="button"
                          onClick={() => setSelectedCategory(cat.name)}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xs text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? "bg-[#80B500] text-white"
                              : "bg-gray-50 text-[#647589] hover:bg-[#80B500]/10 hover:text-[#80B500]"
                          }`}
                        >
                          <span>{cat.name}</span>
                          <span>({cat.count})</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* 4. Latest Blogs Widget */}
              <div className="bg-white border border-gray-200 rounded-xs p-6">
                <h3 className="text-[20px] font-bold text-[#222222] mb-4 border-b-2 border-gray-200 relative after:absolute after:h-[2px] after:w-8 after:bg-[#80B500] after:top-2/3 after:right-21">
                  Latest Blogs
                </h3>
                <div className="space-y-4">
                  {BLOG_POSTS.slice(0, 3).map((recent) => (
                    <div key={recent.id} className="flex items-center gap-3">
                      <div className="w-16 h-14 bg-[#D9D9D9] rounded-xs shrink-0 relative overflow-hidden">
                        {recent.image && (
                          <Image alt="{recent.title}" className="object-cover" fill src="{recent.image}"/>
                        )}
                      </div>
                      <div className="text-left">
                        <p className="flex items-center gap-x-2 text-[9px] text-[#133344] mt-1">
                          <FaCalendarAlt className="text-[#80B500]" />{recent.date}
                        </p>
                        <Link className="text-xs font-semibold text-[#222222] hover:text-[#80B500] line-clamp-2 transition-colors" href="{`/BlogDetails?id=${recent.id}`}">
                          {recent.title}
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 5. Follow Us Widget */}
              <div className="bg-white border border-gray-200 rounded-xs p-6">
                <h3 className="text-[20px] font-bold text-[#222222] mb-4 border-b-2 border-gray-200 relative after:absolute after:h-[2px] after:w-8 after:bg-[#80B500] after:top-2/3 after:right-28">
                  Follow Us
                </h3>
                <div className="flex items-center gap-2.5">
                  {[
                    { icon: FaFacebookF, label: "Facebook" },
                    { icon: FaTwitter, label: "Twitter" },
                    { icon: FaInstagram, label: "Instagram" },
                    { icon: FaGooglePlusG, label: "GooglePlusG" },
                  ].map(({ icon: Icon, label }) => (
                    <a
                      key={label}
                      href="#follow"
                      aria-label={label}
                      className="w-8 h-8 rounded-full bg-gray-100 hover:bg-[#80B500] text-[#222222] hover:text-white flex items-center justify-center text-xs transition-colors"
                    >
                      <Icon/>
                    </a>
                  ))}
                </div>
              </div>

               {/* catagories Grid */}
              <div className="bg-white shadow-md rounded-xs p-6">
                <h3 className="text-[20px] font-bold text-[#222222] mb-4 border-b-2 border-gray-200 relative after:absolute after:h-[2px] after:w-8 after:bg-[#80B500] after:top-2/3 after:right-25">
                  Catagories
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  {categories.map((item) => (
                    <div key={item.id} className="py-2 px-1 text-center border border-[#80B500] text-[#80B500] text-[14px] rounded-full hover:text-white hover:bg-[#80B500] transition-all duration-300">
                      {item.name}
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </div>
  );
}