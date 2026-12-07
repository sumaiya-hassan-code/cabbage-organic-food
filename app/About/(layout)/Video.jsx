"use client";
import React, { useState } from "react";
import { FaPlay } from "react-icons/fa";


const Video = () => {

    const [playVideo, setPlayVideo] = useState(false);

return (

<section className="w-full">
        <div className="w-full h-72 sm:h-96 md:h-115 bg-[#8E8E8E] relative flex items-center justify-center overflow-hidden">
          {!playVideo ? (
            <button
              type="button"
              onClick={() => setPlayVideo(true)}
              aria-label="Play video"
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white  text-[#80B500] hover:bg-[#0A472E] hover:text-white flex items-center justify-center shadow-lg transition-colors duration-300 cursor-pointer"
            >
              <FaPlay className="text-base sm:text-lg ml-0.5" />
            </button>
          ) : (
            <div className="text-white text-center px-4">
              <p className="text-base font-medium mb-3"></p>
              <button
                type="button"
                onClick={() => setPlayVideo(false)}
                className="px-4 py-2 bg-[#80B500] text-white text-sm rounded cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          )}
        </div>
</section>

    )
}

export default Video