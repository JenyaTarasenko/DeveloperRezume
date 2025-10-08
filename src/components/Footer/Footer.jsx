import FooterImage from "../../assets/image/footer1.svg";
import { Github, Linkedin, Send } from "lucide-react";

function Footer(){
    return(
        <>
            <div className="mt-40">
                <div className="flex lg:flex-row flex-col font-jost justify-between gap-10 items-center px-3">
                       
                        <div className="flex flex-row gap-5">
                            {/* <ul className="flex flex-col  gap-3 text-xs text-white">
                                <li>Home</li>
                                <li>Works</li>
                                <li>Skills</li>
                                <li>Social</li>
                            </ul> */}
                            <h6 className="text-white text-5xl uppercase sm:text-8xl text-left">Full stack<br />developer<br />Django React</h6>
                        </div>
                        <img src={FooterImage} />
                </div>
            </div>

            <hr className="border-t border-red-600  w-full mt-20 px-10" />

            <div className="flex justify-between sm:flex-row flex-col px-3 mt-10 gap-5 items-center ">
                <p className="text-white uppercase text-sm">Jenya Tarasenko</p>
                <div className="font-jost text-zinc-400 text-xs">
                    © {new Date().getFullYear()} All rights reserved.
                </div>
                <div className="flex flex-row gap-10">
                       {/* GitHub */}
                    <a href="https://github.com/JenyaTarasenko" target="_blank" rel="noopener noreferrer">
                        <Github className="w-6 h-6 text-white transform transition-transform duration-300 hover:scale-105  hover:text-red-500 active:text-red-500" />
                    </a>

                    {/* LinkedIn */}
                    <a href="https://www.linkedin.com/in/jenya-tarasenko-360839243/" target="_blank" rel="noopener noreferrer">
                        <Linkedin className="w-6 h-6 text-white transform transition-transform duration-300 hover:scale-105 hover:text-red-500 active:text-red-500" />
                    </a>

                    {/* Telegram */}
                    <a href="https://t.me/jenyatarasenko" target="_blank" rel="noopener noreferrer">
                        <Send className="w-6 h-6 text-white transform transition-transform duration-300 hover:scale-105 hover:text-red-500 active:text-red-500" />
                    </a>
                                
                </div>

            </div>
        </>
    );
}
export default Footer;