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
import Login from "../../components/Login/Login";
import Review from "../../components/Review/Review";
import Register from "../../components/Register/Register";
import FormReview from "../../components/FormReview/FormReview";
import ReviewList from "../../components/ReviewList/ReviewList";
import SocialFixed from "../../components/SocialFixed/SocialFixed";





function HomePage(){
    // const userToken = "043ec2d669f2baa74a4cbcda03ade7953a57cb46"; 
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
        <TextSection  subtitle="" title="Reviews" description="Your cool reviews 🧨 🧨 🧨" />
        <ReviewList />
        <SocialFixed />
        <Footer />
   
        {/* <FormReview /> */}
        {/* <Review  /> */}
        </>
    );
}
export default HomePage;