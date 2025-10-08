import Navbar from "../../components/NavBar/NavBar";
import Footer from "../../components/Footer/Footer";
import DetailList from "../../components/DetailList/DetailList";
import WorkProcess from '../../components/WorkProcess/WorkProcess';
import TextSection from "../../components/TextSection/TextSection";
import TextAbout from "../../components/TextAbout/TextAbout";
import SocialFixed from "../../components/SocialFixed/SocialFixed";
import Social from "../../components/Social/Social";

function DetailPage(){
    return(
        <>
        <Navbar />
        <DetailList />
        <TextSection  subtitle="Let’s Work Together" title="Work process" description="My ideal work process, but it doesn't always work out that way. ☕ ☕ ☕" />
        <WorkProcess />
        <TextAbout />
        <Social />
        <SocialFixed />
        <Footer />
        </>
    );
}
export default DetailPage;