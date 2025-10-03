import AboutImage from "../../assets/image/about.svg"

function About(){
    return(
        <div className="flex md:flex-row flex-col mt-20 justify-center  items-center md:gap-2 gap-20">
            <img src={AboutImage} />
            <div class="flex flex-col font-jost text-left">
                <p className="text-xs text-zinc-500 tracking-widest">About </p>
                <h5 className="text-white text-5xl uppercase sm:text-5xl max-w-[400px] mt-5">Full-Stack Developer Django, React and UI/UX Designer.</h5>
                <h6 className="text-zinc-400 font-light max-w-[400px] mt-5">I build modern web applications and websites from scratch, combining reliable backend solutions with user-friendly and visually appealing interfaces. I also provide full deployment services, including hosting on PythonAnywhere. Additionally, I work with Figma and act as a UI/UX designer, ensuring designs are intuitive, attractive, and aligned with user needs</h6>
            </div>
        </div>
       
    );
}
export default About;