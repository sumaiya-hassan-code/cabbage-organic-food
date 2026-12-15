import React from 'react'
import Container from "../../(Componant)/Container"
import Image from 'next/image'
import cinnamon from "../../../public/Cinnamon.png"

export const Banner = () => {
  return (
    <div className='bg-[#F2F2F3] p-40 relative'>
        <Container>
          <h3 className='text-[55px] font-bold text-black'>Blog Details </h3>
          <p className='text-[18px] text-black gap-x-2'>Home &gt; Blog Details</p>
          <Image
          src={cinnamon}
          alt='cinnamon'
          className=' absolute bottom-0 left-0'
          />
        </Container>
    </div>
  )
}
