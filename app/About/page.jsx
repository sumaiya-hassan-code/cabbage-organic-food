import { Banner } from "./(layout)/Banner"
import TeamMember from "../(Layout)/TeamMember"
import Blog from "../About/(layout)/Blogs"
import { Companylogo } from "../(Componant)/Companylogo"
import Video from "./(layout)/Video"
import { AboutUs } from "./(layout)/AboutUs"
import  Client  from "./(layout)/Client"




const About = () => {
return (
    <>
    <Banner/>
    <AboutUs/>
    <Video/>
    <TeamMember/>
    <Client/>
    <Blog/>
    <Companylogo/>
    </>
)
}

export default About