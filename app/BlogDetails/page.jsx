import React from 'react'
import  BlogDetailsPage  from './(Layout)/BlogDetailsPage'
import Image from 'next/image'
import Company_logo from "../../public/company_logo.png"
import { Banner } from './(Layout)/banner'
const BlogDetails = () => {
  return (
    <>
    <Banner/>
    <BlogDetailsPage/>
    <Image
    src={Company_logo}
    alt='Company_logo'
    />
    </>
  )
}

export default BlogDetails