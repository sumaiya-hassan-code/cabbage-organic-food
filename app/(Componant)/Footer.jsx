import React from 'react'
import footer from "../../public/footer.png"
import Group from "../../public/Group 15653.png"
import logo from "../../public/logo2.png"
import Group1 from "../../public/Group 15657.png"
import Container from './Container'
import Image from 'next/image'
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { SiVitess } from "react-icons/si";
import { FaPinterestP } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";

import Link from 'next/link'


const Footer = () => {
  return (
    <div className='relative'>
      <Container>
        <div className="relative">
          <Image
        src={footer}
        alt='footer'
        className='relative'
        />
        <Image
        src={Group}
        alt='Group'
        className=' absolute left-1/2 -translate-1/2 w-5/6 top-0'
        />
        </div>
        <div className="absolute top-35 left-10 right-10">
        <div className=" grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1">
          {/* About us */}   
             <div className="flex flex-col text-left gap-y-3">
              <h3 className='text-2xl font-bold text-white' >About Us.</h3>
              <p className='text-[14px] text-white'>orporate clients and leisure travelers has been relying on Groundlink for dependable safe, and professional chauffeured car service in major cities across World. Indeed it has been more than one decade and fiveyears that Groundlink</p>
                   <div className="flex items-center gap-x-2">
                      <div className=" absolute top-45 h-10 w-10 rounded-full bg-[#E2E2EB] text-[#6A7695] hover:bg-[#80B500] hover:text-[#FBFBFD] transition-all duration-300">
                        <FaFacebookF className=' absolute top-1/2 left-1/2 -translate-1/2' />
                      </div>
                      <div className=" absolute top-45 left-12 h-10 w-10 rounded-full bg-[#E2E2EB] text-[#6A7695] hover:bg-[#80B500] hover:text-[#FBFBFD] transition-all duration-300">
                        <FaTwitter className=' absolute top-1/2 left-1/2 -translate-1/2' />
                      </div>
                      <div className=" absolute top-45 left-24 h-10 w-10 rounded-full bg-[#E2E2EB] text-[#6A7695] hover:bg-[#80B500] hover:text-[#FBFBFD] transition-all duration-300">
                        <SiVitess className=' absolute top-1/2 left-1/2 -translate-1/2' />
                      </div>
                      <div className=" absolute top-45 left-36 h-10 w-10 rounded-full bg-[#E2E2EB] text-[#6A7695] hover:bg-[#80B500] hover:text-[#FBFBFD] transition-all duration-300">
                        <FaPinterestP className=' absolute top-1/2 left-1/2 -translate-1/2' />
                      </div>
                    </div>     
             </div>

             {/* Useful Links */}

             <div className="flex flex-col text-left gap-y-3">
              <h3 className='text-2xl font-bold text-white' >Useful Links</h3>
              <div className="text-[14px] text-white">
                <ul className='flex flex-col text-left gap-y-2'>
                  <li><Link href={"/"}>About</Link></li>
                  <li><Link href={"/"}>News</Link></li>
                  <li><Link href={"/"}>Partners</Link></li>
                  <li><Link href={"/"}>Room Details</Link></li>
                  <li><Link href={"/"}>Gallery</Link></li>
                  <li><Link href={"/"}>Contacts</Link></li>
                </ul>
              </div>
             </div>

             {/* Help? */}

             <div className="flex flex-col text-left gap-y-3">
              <h3 className='text-2xl font-bold text-white' >Help?</h3>
              <div className="text-[14px] text-white">
                <ul className='flex flex-col text-left gap-y-1'>
                  <li><Link href={"/"}>FAQ</Link></li>
                  <li><Link href={"/"}>Term & conditions</Link></li>
                  <li><Link href={"/"}>Reporting</Link></li>
                  <li><Link href={"/"}>Room Details</Link></li>
                  <li><Link href={"/"}>Documentation</Link></li>
                  <li><Link href={"/"}>Support Policy</Link></li>
                  <li><Link href={"/"}>Privacy</Link></li>

                </ul>
              </div>
             </div>

             {/* title/logo */}
             <div className="flex flex-col text-left gap-y-3">
              <Image
              src={logo}
              alt='logo'
              />
              <div className="text-[16px] text-white">
                <p>We are a team of designers and developers create high quality Magento, Prestashop, </p>
              </div>
              <div className="flex items-center gap-x-2 text-[16px] text-white">
                <CiLocationOn/>
                <p>254 Lillian Blvd, Holbrook</p>
              </div>
               <div className="relative">
                <input 
               placeholder=' Enter email address'
               className='text-[16px] text-[#42518B] w-full p-2 bg-white'
               type="email" />
               <button className='absolute top-1 right-1 bg-[#80B500] p-1 text-white text-[16px]'>Subscribe</button>
               </div>

             </div>




        </div>  
        </div> 

        {/* copy rights arya*/}
        <div className="bg-[#36373d] p-10">
          <div className="flex items-center justify-between">
            <p className='text-[16px] text-white'>© TunaThemes 2024 All rights reserved.</p>
            <Image
            src={Group1}/>          
          </div>
        </div>
                      
      </Container>                       
    </div>
  )
}




export default Footer
