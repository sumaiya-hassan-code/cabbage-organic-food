import Image from "next/image"
import company_logo from "../../public/company_logo.png"

export const Companylogo = () => {
  return (
    <div>
        <Image
        src={company_logo}
        alt="company_logo"
        className="w-full mx-auto"
        />
    </div>
  )
}
