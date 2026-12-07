import { Banner } from "./(layout)/Banner"
import TeamMember from "../(Layout)/TeamMember"
import Blog from "../About/(layout)/Blogs"
import { Companylogo } from "../(Componant)/Companylogo"
import Video from "./(layout)/Video"


const About = () => {
return (
    <>
    <Banner/>
    <Video/>
    <TeamMember/>
    <Blog/>
    <Companylogo/>
    </>
)
}

export default About