import New from "../../assets/image/test.svg";
import Skills from "../../assets/image/skills.svg";
import SkillsOne from "../../assets/image/skills1.svg";


function Technology(){
    
    return(

        <>
            <div id="skills" className="flex lg:flex-row flex-col items-center justify-center mt-20 gap-5 ">
                <img src={Skills} className="w-full max-w-[600px] h-auto object-cover" />
                <div className="flex flex-col font-jost text-left max-w-[500px] items-start">
                    <h5 className="text-white text-3xl">Django & Backend Development</h5>
                    <h6 className="text-zinc-400 font-light mt-5">Skilled in building robust backend solutions with Django and Django REST Framework, including models, authentication, and API configuration. Experienced in integrating with React frontend, developing custom admin panels, and connecting third-party services for full-featured web applications.</h6>
                    <div className="flex flex-row flex-wrap gap-1 max-w-[400px] mt-10">
                        <div className="p-2 border border-zinc-400 rounded-3xl bg-transparent text-white transform transition-transform duration-300 hover:scale-105">
                            <p className="text-xs text-white font-light">
                                Python 
                            </p>
                        </div>

                        <div className="p-2 border border-zinc-400 rounded-3xl bg-transparent text-white transform transition-transform duration-300 hover:scale-105">
                            <p className="text-xs text-white font-light">
                                Django
                            </p>
                        </div>
                        <div className="p-2 border border-zinc-400 rounded-3xl bg-transparent text-white transform transition-transform duration-300 hover:scale-105">
                            <p className="text-xs text-white font-light">
                                DRFramework
                            </p>
                        </div>

                        <div className="p-2 border border-zinc-400 rounded-3xl bg-transparent text-white transform transition-transform duration-300 hover:scale-105">
                            <p className="text-xs text-white font-light">
                                Celery
                            </p>
                        </div>

                        <div className="p-2 border border-zinc-400 rounded-3xl bg-transparent text-white transform transition-transform duration-300 hover:scale-105">
                            <p className="text-xs text-white font-light">
                                PythonAnywhere
                            </p>
                        </div>

                        <div className="p-2 border border-zinc-400 rounded-3xl bg-transparent text-white transform transition-transform duration-300 hover:scale-105">
                            <p className="text-xs text-white font-light">
                                Git-hub
                            </p>
                        </div>
                        <div className="p-2 border border-zinc-400 rounded-3xl bg-transparent text-white transform transition-transform duration-300 hover:scale-105">
                            <p className="text-xs text-white font-light">
                                PostgreSQL
                            </p>
                        </div>
                        <div className="p-2 border border-zinc-400 rounded-3xl bg-transparent text-white transform transition-transform duration-300 hover:scale-105">
                            <p className="text-xs text-white font-light">
                                SQLite
                            </p>
                        </div>
                        <div className="p-2 border border-zinc-400 rounded-3xl bg-transparent text-white transform transition-transform duration-300 hover:scale-105">
                            <p className="text-xs text-white font-light">
                                Docker
                            </p>
                        </div>

                        
                    </div>    
                </div>
            </div>
            <hr class="border-t border-white w-full mt-20 px-10" />

            <div className="flex lg:flex-row flex-col items-center justify-center mt-20 gap-5 ">
                <img src={SkillsOne} className="w-full max-w-[600px] h-auto object-cover" />
                <div className="flex flex-col font-jost text-left max-w-[500px] items-start">
                    <h5 className="text-white text-3xl">React & Frontend Development</h5>
                    <h6 className="text-zinc-400 font-light mt-5">Skilled in building robust backend solutions with Django and Django REST Framework, including models, authentication, and API configuration. Experienced in integrating with React frontend, developing custom admin panels, and connecting third-party services for full-featured web applications.</h6>
                    <div className="flex flex-row flex-wrap gap-1 max-w-[400px] mt-10">
                        <div className="p-2 border border-zinc-400 rounded-3xl bg-transparent text-white transform transition-transform duration-300 hover:scale-105">
                            <p className="text-xs text-white font-light">
                                JavaScript
                            </p>
                        </div>

                        <div className="p-2 border border-zinc-400 rounded-3xl bg-transparent text-white transform transition-transform duration-300 hover:scale-105">
                            <p className="text-xs text-white font-light">
                                React
                            </p>
                        </div>
                        <div className="p-2 border border-zinc-400 rounded-3xl bg-transparent text-white transform transition-transform duration-300 hover:scale-105">
                            <p className="text-xs text-white font-light">
                                HTML
                            </p>
                        </div>

                        <div className="p-2 border border-zinc-400 rounded-3xl bg-transparent text-white transform transition-transform duration-300 hover:scale-105">
                            <p className="text-xs text-white font-light">
                                CSS
                            </p>
                        </div>

                        <div className="p-2 border border-zinc-400 rounded-3xl bg-transparent text-white transform transition-transform duration-300 hover:scale-105">
                            <p className="text-xs text-white font-light">
                                ReactHooks
                            </p>
                        </div>

                        <div className="p-2 border border-zinc-400 rounded-3xl bg-transparent text-white transform transition-transform duration-300 hover:scale-105">
                            <p className="text-xs text-white font-light">
                                Tailwind CSS
                            </p>
                        </div>
                        <div className="p-2 border border-zinc-400 rounded-3xl bg-transparent text-white transform transition-transform duration-300 hover:scale-105">
                            <p className="text-xs text-white font-light">
                                Bootstrap5
                            </p>
                        </div>
                        <div className="p-2 border border-zinc-400 rounded-3xl bg-transparent text-white transform transition-transform duration-300 hover:scale-105">
                            <p className="text-xs text-white font-light">
                                Responsive Design
                            </p>
                        </div>
                        <div className="p-2 border border-zinc-400 rounded-3xl bg-transparent text-white transform transition-transform duration-300 hover:scale-105">
                            <p className="text-xs text-white font-light">
                                UI-UX
                            </p>
                        </div>

                        <div className="p-2 border border-zinc-400 rounded-3xl bg-transparent text-white transform transition-transform duration-300 hover:scale-105">
                            <p className="text-xs text-white font-light">
                                Figma
                            </p>
                        </div>

                        
                    </div>    
                </div>
            </div>
        </>
    );
}
export default Technology;
