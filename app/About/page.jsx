import { Banner } from "./(layout)/Banner"
import TeamMember from "../(Layout)/TeamMember"
import Blog from "../About/(layout)/Blogs"
import { Companylogo } from "../(Componant)/Companylogo"
import Video from "./(layout)/Video"
import { AboutUs } from "./(layout)/AboutUs"


const About = () => {
return (
    <>
    <Banner/>
    <AboutUs/>
    <Video/>
    <TeamMember/>
    <Blog/>
    <Companylogo/>
    </>
)
}

export default About