"use client"
import React from 'react'
import Container from "../app/(Componant)/Container"
import {Companylogo} from "../app/(Componant)/Companylogo"
import Image from 'next/image'
import cinnamon from "../public/Cinnamon.png"
import content from "../public/content.png"
import Link from 'next/link'

const error = () => {
  return (
    <>
    <div className='bg-[#F6F6F6] p-40 relative'>
        <Container>
          <h3 className='text-[55px] font-bold text-black'>Error Page</h3>
          <p className='text-[18px] text-black gap-x-2'>Home &gt; 404 Error</p>
          <Image
          src={cinnamon}
          alt='cinnamon'
          className=' absolute bottom-0 left-0'
          />
        </Container>
    </div>
    <Container>
      <Image
      src={content}
      alt='content'
      className='w-full'
      />
      <div className="flex flex-col text-center gap-y-4 -mt-60 mb-60">
        <p className='text-[36px] font-bold'>oops! The page you requested was not found!</p>
        <p className='text-[16px] text-[#5C727D]'>Sorry, But the page you are looking for does&apos;t exist!</p>
        <Link href={"/"}>
        <button className='bg-[#80B500] mx-auto w-1/7 p-4 text-white text-[16px] font-bold '>Back To Home</button>
        </Link>
      </div>
    </Container>
    <Companylogo/>
    </>
  )
}

export default error