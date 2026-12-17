import Link from "next/link"
import video from "../../public/Group 15167.png"
import Image from 'next/image'
const Video = () => {
  return (
    <div>
      <Link href={"/Contact"}>
        <Image
        src={video}
        alt="video"
        className="w-full"
        />
      </Link>
    </div>
  )
}

export default Video