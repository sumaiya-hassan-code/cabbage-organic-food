"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export const CustomLink = ({children,className,href}) => {
    let path = usePathname()
    let active=path==href
return (
    <Link href={href} className={`${active ? "text-[#80B500]" : ""} ${className}`}>{children}</Link>
)
}

export default CustomLink;