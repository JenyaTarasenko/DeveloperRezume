import Navbar from "../../components/NavBar/NavBar";
import Footer from "../../components/Footer/Footer";
import Login from "../../components/Login/Login";
import SocialFixed from "../../components/SocialFixed/SocialFixed";

function LoginPage(){
    return(
        <>
            <Navbar />
            <Login />
            <SocialFixed />
            <Footer />
        </>
    );
}

export default LoginPage;