import React from 'react'
import Container from '../(Componant)/Container'
import juri from "../../public/jhuri.png"
import counter from "../../public/counter.png"
import Image from 'next/image'


const Faqs = () => {
  return (
    <div>
        <Container>
            <div className="flex flex-col items-center text-center mt-20">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#222222] mb-2">Some Questions</h2>
                <p className="text-gray-500 text-xs sm:text-sm">
                A highly efficient slip-ring scanner for today's diagnostic requirements.</p>
            </div>
            <div className=" grid lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-1 mt-10">
                <div className=""></div>
                <div className="">
                    <Image
                    src={juri}
                    alt='juri'
                    />
                </div>
            </div>
            <div className="">
                <Image
                src={counter}
                alt='counter'
                />
            </div>
        </Container>
    </div>
  )
}

export default Faqs