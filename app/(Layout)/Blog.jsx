import React from 'react'
import Container from '../(Componant)/Container'
import Image from 'next/image'
import { FaRegEye } from "react-icons/fa";
import { FaCalendarAlt } from "react-icons/fa";
import { IoIosArrowDroprightCircle } from "react-icons/io";
import Group from "../../public/Group 15653.png"



const blogs=[
  {
    id:1,
    views:238,
    date: "July 27,2020",
    title:"Pure is the most healthy and most nourishing food",
    caption: "Owt to do with me cracking goal arse over tit cup of tea brolly in my flat victoria sponge cup of" ,
    image:null,
  },
  {
    id:2,
    views:238,
    date:"July 27,2020",
    title:"Nature's Path Organic Food Blog is a place to find",
    caption: "Owt to do with me cracking goal arse over tit cup of tea brolly in my flat victoria sponge cup of" ,
    image:null,
  },

  {
    id:3,
    views:238,
    date: "July 27,202",
    title:"Organics is a hair care brand known for its focus on inco",
    caption: "Owt to do with me cracking goal arse over tit cup of tea brolly in my flat victoria sponge cup of" ,
    image:null,
  }
]

const blog = () => {
  return (
    <div className='pb-30 relative'>
        <Container>
            <div className="flex flex-col items-center text-center mt-20 mb-20">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#222222] mb-2">Leatest Blog</h2>
                <p className="text-gray-500 text-xs sm:text-sm">
                A highly efficient slip-ring scanner for today's diagnostic requirements.</p>
            </div>
            <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 m-auto place-items-center max-w-5xl gap-x-30">
              {blogs.map((item) => (
                <div key={item.id} className="w-85 h-120 rounded-md shadow-md p-4 flex flex-col">
                  <div className="w-full h-4/7 bg-[#C8CACF] rounded-md ">
                  {blogs.image && (
                    <Image
                    src={item.image}
                    alt='blog Image'
                    />
                  )}
                  </div>
                  <div className="flex flex-col text-left gap-y-4">
                    <div className="flex items-center gap-x-2">
                      <div className="flex items-center gap-x-2 text-[#647589] text-md"><FaRegEye className="text-[#80B500]"/>{item.views}</div>
                      <span className='text-[#80B500]'>|</span>
                      <div className="text-[#647589] flex items-center gap-x-2 text-md"><FaCalendarAlt className="text-[#80B500]"/>{item.date}</div>
                    </div>
                    <p className='lg:text-[20px] sm:text-xl font-bold text-[#232323] hover:underline underline-offset-4 transition-all duration-300'>{item.title}</p>
                    <p className='text-[#647589] lg:text-[13.5px] sm:text-sm'>{item.caption}</p>
                    <div className='lg:text-[16px] sm:text-sm font-bold text-[#232323] flex items-center gap-x-2 hover:text-[#80B500] transition-all duration-300'>Read More<IoIosArrowDroprightCircle/></div>
                  </div>
                </div>
              ))}
            </div>
            <Image
            src={Group}
            alt='Group'
            className=' absolute max-auto -bottom-20 z-100'
            />
        </Container>
    </div>
  )
}

export default blog