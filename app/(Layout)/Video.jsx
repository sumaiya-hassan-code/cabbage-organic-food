import video from "../../public/Group 15167.png"
import Image from 'next/image'
const Video = () => {
  return (
    <div>
        <Image
        src={video}
        alt="video"
        className="w-full"
        />
    </div>
  )
}

export default Video