import slider from "../../../public/About-slider.png"
import Container from "../../(Componant)/Container"
import Image from "next/image"

export const Banner = () => {
  return (
    <section>
        <Container>
            <Image
            src={slider}
            alt="slider"
            />
        </Container>
    </section>
  )
}
