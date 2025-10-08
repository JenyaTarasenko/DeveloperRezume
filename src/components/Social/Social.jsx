import { Github, Linkedin, Send } from "lucide-react";


function Social(){

    return(
        <>
            <div  id="social" className="flex flex-col items-center font-jost mt-20">
                <h5 className="text-zinc-600 text-sm tracking-widest">communication and cooperation</h5>
                <h6 className="text-red-600 text-5xl uppercase sm:text-8xl">My social<br />networks</h6>
                <div className="flex flex-row gap-10 mt-20">
                       {/* GitHub */}
                    <a href="https://github.com/JenyaTarasenko" target="_blank" rel="noopener noreferrer">
                        <Github className="w-6 h-6 text-white transform transition-transform duration-300 hover:scale-105 hover:text-red-500 active:text-red-500" />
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
export default Social;