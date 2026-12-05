"use client";

import Image from "next/image";
import Container from "../(Componant)/Container";
import icon1 from "../../public/icon.png"
import icon2 from "../../public/icon (1).png"
import icon3 from "../../public/icon (2).png"
import icon4 from "../../public/icon (5).png"
import icon5 from "../../public/icon (3).png"
import icon6 from "../../public/icon (4).png"
import basketImg from "../../public/jhurirrr.png";

const leftFacilities = [
  {
    id: 1,
    title: "Eat Healthy Food",
    desc: "Freshly harvested organic produce packed with essential nutrients for a healthy lifestyle.",
    image: icon1 ,
  },
  {
    id: 2,
    title: "Pesticide Free",
    desc: "Grown naturally without harmful chemicals or synthetic pesticides for pure quality.",
    image: icon2 ,
  },
  {
    id: 3,
    title: "Sweet Exotic Food",
    desc: "Handpicked seasonal and exotic varieties delivered straight from local farms.",
    image: icon3 ,
  },
];

const rightFacilities = [
  {
    id: 4,
    title: "Order Flexibility",
    desc: "Customize your weekly organic box anytime with easy scheduling and fast delivery.",
    image: icon4 ,
  },
  {
    id: 5,
    title: "Variety & Selection",
    desc: "Choose from hundreds of fresh fruits, vegetables, grains, and farm essentials.",
    image: icon5 ,
  },
  {
    id: 6,
    title: "Livestock Product",
    desc: "Ethically raised dairy, eggs, and farm products sourced from trusted local growers.",
    image: icon6 ,
  },
];

export const ProductFacilities = () => {
  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="mt-20 text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#222222] mb-2">
            Product Facilities
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm max-w-md mx-auto">
            Discover why thousands of families trust our farm-fresh organic products every day.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-10">
          
          <div className="space-y-8">
            {leftFacilities.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 text-left group"
              >
                {item.image && (
                    <Image
                    src={item.image}
                    alt="icon"
                    />
                )}
                <div>
                  <h3 className="font-bold text-gray-800 text-base mb-1 group-hover:text-[#80B500] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <div className="relative w-[260px] sm:w-[320px] h-auto">
              <Image alt="Organic Food Basket" className="w-full h-auto object-contain" src={basketImg}/>
            </div>
          </div>

          <div className="space-y-8">
            {rightFacilities.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 text-left group"
              >
                {item.image && (
                    <Image
                    src={item.image}
                    alt="icon"
                    />
                )}
                <div>
                  <h3 className="font-bold text-gray-800 text-base mb-1 group-hover:text-[#80B500] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </Container>
    </section>
  );
};

export default ProductFacilities;