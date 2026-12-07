import React from 'react'
import Container from "../../(Componant)/Container";

export const AboutUs = () => {
  return (
    <section className="px-40 py-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Text Column */}
            <div className="flex flex-col items-start text-left">
              <span className="text-xs sm:text-sm font-semibold text-[#80B500] mb-2">
                Know More About Shop
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#222222] leading-tight mb-5">
                Trusted Organic Food Store For People
              </h2>
              <p className="text-sm sm:text-base text-[#647589] leading-relaxed mb-4">
                Buy natural, sustainable and chemicalfree products from local
                the country. We are a strong community of 100,000+
              </p>
              <p className="text-xs sm:text-sm text-[#647589] leading-relaxed mb-6">
                sellers who aspire to be good, do good, and spread goodness. We
                democratic, self-sustaining, two-sided marketplace which thrives
                on trust and is built on community and quality content.
              </p>
              <div>
                <h3 className="text-base font-bold text-[#222222]">
                  Jerry Henson
                </h3>
                <p className="text-xs text-[#647589]">Shop Director</p>
              </div>
            </div>

            {/* Right Two Image Placeholders */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6 items-start">
              <div className="h-64 sm:h-80 bg-[#E5E7EB] rounded-sm overflow-hidden relative mt-6">
                {/* <Image src={img1} alt="Organic farm" fill className="object-cover" /> */}
              </div>
              <div className="h-64 sm:h-80 bg-[#D1D5DB] rounded-sm overflow-hidden relative">
                {/* <Image src={img2} alt="Fresh produce" fill className="object-cover" /> */}
              </div>
            </div>
          </div>
        </Container>
      </section>
  )
}
