import Navbar from "../../components/NavBar/NavBar";
import MainSection from "../../components/MainSection/MainSaction";
import Bast from "../../components/Bast/Bast";
import About from "../../components/About/About";
import Skill from "../../components/Skill/Skill";
import TextSection from "../../components/TextSection/TextSection";
import ListProject from '../../components/ListProject/ListProject';
import WorkProcess from '../../components/WorkProcess/WorkProcess';
import Social from '../../components/Social/Social';
import Technology from '../../components/Technology/Technology';
import JobSection from '../../components/JobSection/JobSection';
import Footer from '../../components/Footer/Footer';
import ContactForm from "../../components/ContactForm/ContactForm";




function HomePage(){
    return(
        <>
        <Navbar />
        <MainSection />
        <Bast />
        <About />
        <Skill />
        <TextSection  subtitle="Our Services" title="Portfolio" description="Selected projects I’ve worked on recently that demonstrate my experience in building responsive, user-friendly, and scalable applications. 🔥🔥🔥" />
        <ListProject />
        <TextSection  subtitle="Let’s Work Together" title="Work process" description="My ideal work process, but it doesn't always work out that way. ☕ ☕ ☕" />
        <WorkProcess />
        <Social />
        <TextSection  subtitle="" title="Skills" description="" />
        <Technology />
        <TextSection  subtitle="Development experience" title="experience" description="Here are collected the latest places of work 🧨 🧨 🧨" />
        <JobSection />
        <ContactForm />
        <Footer />
        
        </>
    );
}
export default HomePage;