"use client";

import React from "react";
import Image from "next/image";
import Container from "../(Componant)/Container";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";



const teamMembers = [
  {
    id: 1,
    name: "John Abraham",
    role: "Consultant",
    image: null, 
  },
  {
    id: 2,
    name: "John Abraham",
    role: "Organizer",
    image: null,
  },
  {
    id: 3,
    name: "John Abraham",
    role: "Manager",
    image: null,
  },
];

export const TeamMember = () => {
  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#222222] mb-2">
            Team Member
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm max-w-md mx-auto">
            A highly efficient slip-ring scanner for today&apos;s diagnostic requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="group flex flex-col items-center text-center"
            >
              <div className="relative w-52 h-52 sm:w-56 sm:h-56 mb-5 flex items-center justify-center">
                <div
                  className={`absolute inset-0 rounded-full border-2 transition-all duration-500 ${
                    member.featured
                      ? "border-[#80B500] scale-105 rotate-150"
                      : "border-transparent group-hover:border-[#80B500] group-hover:scale-105 group-hover:rotate-150"
                  }`}
                />
                <div
                  className={`absolute -inset-1.5 rounded-full border border-t-[#80B500] border-r-transparent border-b-[#80B500] border-l-transparent transition-all duration-500 ${
                    member.featured
                      ? "opacity-100 -rotate-120"
                      : "opacity-0 group-hover:opacity-100 group-hover:-rotate-120"
                  }`}
                />

                <div className="relative w-full h-full rounded-full bg-[#BDBDBD] overflow-hidden">
                  {member.image && (
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                </div>
              </div>

              <h3 className="text-lg font-bold text-[#222222] mb-0.5 group-hover:text-[#80B500] transition-colors">
                {member.name}
              </h3>
              <p className="text-gray-400 text-xs mb-3">{member.role}</p>

              <div className="flex items-center justify-center gap-2.5">
                <a
                  href="#"
                  aria-label="Facebook"
                  className= "w-6 h-6 rounded-full flex items-center justify-center text-[10px] transition-colors duration-300 text-black bg-[#E9EFE0] text-[#80B500] hover:bg-[#80B500] hover:text-white"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="#"
                  aria-label="Twitter"
                  className="w-6 h-6 rounded-full bg-[#E9EFE0] text-black hover:bg-[#80B500] hover:text-white flex items-center justify-center text-[10px] transition-colors duration-300"
                >
                  <FaTwitter />
                </a>
                <a
                  href="#"
                  aria-label="Instagram"
                  className="w-6 h-6 rounded-full bg-[#E9EFE0] text-black hover:bg-[#80B500] hover:text-white flex items-center justify-center text-[10px] transition-colors duration-300"
                >
                  <FaInstagram />
                </a>
                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="w-6 h-6 rounded-full bg-[#E9EFE0] text-black hover:bg-[#80B500] hover:text-white flex items-center justify-center text-[10px] transition-colors duration-300"
                >
                  <FaLinkedinIn />
                </a>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default TeamMember;