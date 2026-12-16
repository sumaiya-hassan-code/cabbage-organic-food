"use client";
import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import Container from "../../(Componant)/Container";
import { FaCalendarAlt, FaRegComments, FaCheckCircle,FaPlay, FaSearch, FaStar, FaFacebookF, FaTwitter,FaInstagram,FaLinkedinIn,FaGooglePlusG,} from "react-icons/fa";
import { IoMdContact } from "react-icons/io";

const BLOG_ARTICLES = [
  {
    id: "1",
    title: "How Organic Vegetables Support Everyday Immunity and Wellness",
    date: "Dec 10, 2026",
    commentsCount: 14,
    category: "Organic Farming",
    paragraphs: [
      "Fresh organic vegetables harvested at peak ripeness deliver natural micronutrients, fiber, and phytonutrients that help support daily digestion and immune defense.",
      "Avoiding synthetic pesticides and harsh chemical fertilizers protects soil health while keeping everyday meals cleaner for your family.",
    ],
    callout:
      "Consistent daily servings of seasonal greens and colorful produce build long-term vitality better than irregular crash diets.",
    highlights: [
      "Harvested fresh without synthetic chemical sprays",
      "Rich in natural vitamins, minerals, and dietary fiber",
      "Supports local growers and sustainable soil stewardship",
    ],
    image: null,
  },
  {
    id: "2",
    title: "Cold-Pressed Fruit Juices vs Packaged Drinks: What Makes the Difference",
    date: "Dec 06, 2026",
    commentsCount: 9,
    category: "Fresh Juices",
    paragraphs: [
      "Cold-pressing extracts juice slowly without high heat, helping preserve delicate vitamins, natural enzymes, and authentic fruit flavor.",
      "Choosing pure fruit blends without excess refined sugar gives you a cleaner, more refreshing option for busy mornings.",
    ],
    callout:
      "Always check ingredient labels—real fruit juice should taste vibrant and natural rather than overly sweet.",
    highlights: [
      "Gentle cold-press extraction without high heat",
      "No added refined sugar or artificial preservatives",
      "Great paired with breakfast or post-walk hydration",
    ],
    image: null,
  },
  {
    id: "3",
    title: "Inside Our Farm-to-Table Harvest Process for Fresh Greens",
    date: "Dec 02, 2026",
    commentsCount: 21,
    category: "Organic Farming",
    paragraphs: [
      "Morning harvesting keeps leafy greens crisp and hydrated right from the field to sorting and careful packing.",
      "Shorter supply chains reduce transit delay so your kitchen gets fresher ingredients with less waste.",
    ],
    callout:
      "Proper cool storage right after harvest is key to keeping leafy greens crisp and flavorful.",
    highlights: [
      "Early-morning harvest for maximum crispness",
      "Careful quality sorting and hygienic handling",
      "Fast delivery from farm to home kitchen",
    ],
    image: null,
  },
];

const INITIAL_COMMENTS = [
  {
    id: 1,
    author: "Tanvir Ahmed",
    date: "Dec 11, 2026",
    rating: 5,
    text: "Very helpful article! The tips on storing fresh greens and picking seasonal produce are super practical.",
  },
  {
    id: 2,
    author: "Nusrat Jahan",
    date: "Dec 12, 2026",
    rating: 5,
    text: "Love reading these organic food guides. Looking forward to more healthy recipes and juice ideas.",
  },
];

const SIDEBAR_CATEGORIES = [
  { name: "Vegetables", count: 14 },
  { name: "Herbel Medicine", count: 21 },
  { name: "Olive Oil massage", count: 17 },
  { name: "Fishes & meats ", count: 265 },
  { name: "Organic Foods ", count: 9 },
];

const categories = [
  { id : 1 , name : "Business"},
  { id : 2 , name : "Healthy"},
  { id : 3 , name : "Organic"},
  { id : 4 , name : "pastas"},
  { id : 5 , name : "Toamtos"},
  { id : 6 , name : "Topics"}
];

function BlogDetailsContent() {
  const searchParams = useSearchParams();
  const idParam = searchParams.get("id");

  const article = useMemo(() => {
    return (
      BLOG_ARTICLES.find((item) => item.id === String(idParam)) ||
      BLOG_ARTICLES[0]
    );
  }, [idParam]);

  const [comments, setComments] = useState(INITIAL_COMMENTS);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [commentText, setCommentText] = useState("");
  const [formMessage, setFormMessage] = useState("");

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !commentText.trim()) {
      setFormMessage("Please fill out your name, email, and comment.");
      return;
    }

    const newComment = {
      id: Date.now(),
      author: name.trim(),
      date: "Just now",
      rating: 5,
      text: commentText.trim(),
    };

    setComments((prev) => [newComment, ...prev]);
    setName("");
    setEmail("");
    setCommentText("");
    setFormMessage("Your comment has been posted.");
  };

  return (
    <div className="w-full bg-white">
      <section className="w-full py-16 md:py-24 bg-[#FAFAFA]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Article + Comments + Form (8 cols) */}
            <div className="lg:col-span-8 space-y-8">
              <article className="bg-white border border-gray-200 rounded-xs p-6 sm:p-8 text-left">
                {/* Featured Cover */}
                <div className="w-full h-64 sm:h-96 bg-[#D9D9D9] rounded-xs relative overflow-hidden mb-6">
                  {article.image && (
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-4 text-xs text-[#647589] mb-3">
                  <span className="inline-flex items-center gap-1.5">
                    <FaCalendarAlt className="text-[#80B500]" />
                    {article.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FaRegComments className="text-[#80B500]" />
                    {article.commentsCount + comments.length - INITIAL_COMMENTS.length}{" "}
                    Comments
                  </span>
                </div>

                {/* Title */}
                <h1 className="text-xl sm:text-3xl font-bold text-[#222222] mb-4">
                  {article.title}
                </h1>

                {/* Paragraphs */}
                <div className="space-y-4 text-xs sm:text-sm text-[#647589] leading-relaxed">
                  {article.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {/* Highlight Callout Box */}
                <blockquote className="my-6 bg-[#F6F3E8] border-l-4 border-[#80B500] p-4 sm:p-5 rounded-xs text-xs sm:text-sm font-medium text-[#222222] italic">
                  &ldquo;{article.callout}&rdquo;
                </blockquote>

                {/* Checklist */}
                <ul className="space-y-2.5 my-6 text-xs sm:text-sm text-[#647589]">
                  {article.highlights.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <FaCheckCircle className="text-[#80B500] mt-1 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Two-Column Media Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                  <div className="h-44 sm:h-52 bg-[#D9D9D9] rounded-xs" />
                  <div className="h-44 sm:h-52 bg-[#D9D9D9] rounded-xs relative flex items-center justify-center">
                    <button
                      type="button"
                      aria-label="Play article video"
                      className="w-12 h-12 rounded-full bg-[#80B500] hover:bg-[#0A472E] text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                    >
                      <FaPlay className="text-xs ml-0.5" />
                    </button>
                  </div>
                </div>

                {/* Bottom Bar */}
                <div className=" mx-auto max-w-50">
                  <div className="flex items-center text-center gap-2.5">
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
                      <Icon />
                    </a>
                  ))}
                </div>
                </div>
              </article>

              {/* Reviews List */}
              <div className="bg-white border border-gray-200 rounded-xs p-6 sm:p-8 text-left space-y-6">
                <p className="text-[22px] font-bold text-[#232323] mb-5 relative before:absolute before:h-5.5 before:w-1 before:bg-[#80B500] before:top-1 before:-ml-2 ml-2 ">
                  Reviews 
                </p>

                <div className="divide-y divide-gray-100">
                  {comments.map((c) => (
                    <div key={c.id} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-[#222222]">
                            {c.author}
                          </span>
                          <span className="text-[11px] text-[#647589]">
                            • {c.date}
                          </span>
                        </div>
                        <div className="flex items-center gap-0.5 text-amber-400 text-xs">
                          {Array.from({ length: c.rating }).map((_, i) => (
                            <FaStar key={i} />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm text-[#647589] leading-relaxed">
                        {c.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Write a Review / Comment Form */}
              <div className="bg-[#F4F4F8] rounded-xs p-6 sm:p-8 text-left">
                <p className="text-[22px] font-bold text-[#232323] mb-5 relative before:absolute before:h-5.5 before:w-1 before:bg-[#80B500] before:top-1 before:-ml-2 ml-2 ">
                  Write A Review
                </p>

                <form onSubmit={handleCommentSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setFormMessage("");
                      }}
                      placeholder="Your Name *"
                      className="w-full border-b-2 border-gray-200 rounded-xs px-3.5 py-2.5 text-xs sm:text-sm text-[#133344] focus:outline-none focus:border-[#80B500]"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setFormMessage("");
                      }}
                      placeholder="Your Email *"
                      className="w-full border-b-2 border-gray-200 rounded-xs px-3.5 py-2.5 text-xs sm:text-sm text-[#133344] focus:outline-none focus:border-[#80B500]"
                    />
                  </div>

                  <textarea
                    rows={5}
                    value={commentText}
                    onChange={(e) => {
                      setCommentText(e.target.value);
                      setFormMessage("");
                    }}
                    placeholder="Write your comment *"
                    className="w-full border-b-2 border-gray-200 rounded-xs px-3.5 py-2.5 text-xs sm:text-sm text-[#133344] focus:outline-none focus:border-[#80B500]"
                  />

                  <label className="flex items-center gap-x-2">
                    <input 
                    className="accent-[#80B500]" 
                    type="checkbox" />
                    <p className="text-[14px] text-[#133344]">Save my name, email, and website in this browser for the next time I comment.</p>
                  </label>

                  <button
                    type="submit"
                    className="bg-[#80B500] hover:bg-[#0A472E] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-xs transition-colors cursor-pointer"
                  >
                    Post Comment
                  </button>

                  {formMessage && (
                    <p className="text-xs font-medium text-[#80B500]">
                      {formMessage}
                    </p>
                  )}
                </form>
              </div>
            </div>

            {/* Right Column: Sidebar (4 cols) */}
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

              {/* Search */}
              <div className="bg-white shadow-md rounded-xs p-6">
                <h3 className="text-[20px] border-b-2 border-gray-200 font-bold text-[#222222] mb-4 relative after:absolute after:h-[2px] after:w-5 after:bg-[#80B500] after:top-2/3 after:right-38">
                  Search
                </h3>
                <div className="flex items-center border border-gray-200 rounded-xs overflow-hidden">
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full px-3.5 py-2.5 text-xs text-[#222222] focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Search"
                    className="bg-[#80B500] hover:bg-[#0A472E] text-white px-4 py-3 transition-colors cursor-pointer"
                  >
                    <FaSearch className="text-xs" />
                  </button>
                </div>
              </div>

              {/* Categories */}
              <div className="bg-white shadow-md rounded-xs p-6">
                <h3 className="text-[20px] border-b-2 border-gray-200 font-bold text-[#222222] mb-4 relative after:absolute after:h-[2px] after:w-5 after:bg-[#80B500] after:top-2/3 after:right-28">
                  Categories
                </h3>
                <ul className="space-y-2 text-xs">
                  {SIDEBAR_CATEGORIES.map((cat) => (
                    <li key={cat.name}>
                      <Link
                        href="/Blog"
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xs bg-gray-50 text-[#647589] hover:bg-[#80B500] hover:text-white transition-colors"
                      >
                        <span>{cat.name}</span>
                        <span>({cat.count})</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Latest Blogs */}
              <div className="bg-white shadow-md rounded-xs p-6">
                <h3 className="text-[20px] border-b-2 border-gray-200 font-bold text-[#222222] mb-4 relative after:absolute after:h-[2px] after:w-5 after:bg-[#80B500] after:top-2/3 after:right-25">
                  Latest Blogs
                </h3>
                <div className="space-y-4">
                  {BLOG_ARTICLES.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="w-16 h-14 bg-[#D9D9D9] rounded-xs shrink-0" />
                      <div className="text-left">
                        <p className="flex items-center gap-x-2 text-[9px] text-[#133344] mt-1">
                          <FaCalendarAlt className="text-[#80B500]" />{item.date}
                        </p>
                        <Link
                          href={`/BlogDetails?id=${item.id}`}
                          className="text-xs font-semibold text-[#222222] hover:text-[#80B500] line-clamp-2 transition-colors"
                        >
                          {item.title}
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Follow Us */}
              <div className="bg-white shadow-md rounded-xs p-6">
                <h3 className="text-[20px] border-b-2 border-gray-200 font-bold text-[#222222] mb-4 relative after:absolute after:h-[2px] after:w-8 after:bg-[#80B500] after:top-2/3 after:right-27">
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
                      <Icon />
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

export default function BlogDetailsPage() {
return (
    <Suspense
      fallback={<div className="py-20 text-center text-sm">Loading...</div>}>
      <BlogDetailsContent />
    </Suspense>
  );
}