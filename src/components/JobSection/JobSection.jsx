 import Up from '../../assets/image/upwork.svg';
 import Studio from '../../assets/image/studio.svg';


function JobSection(){
    return(
        <>
            <div className="flex flex-row flex-wrap items-start justify-center gap-5 mt-20">

                <div className="flex items-start flex-col font-jost w-[320px]">
                    <img src={Up}  className='w-[100px]'/>
                    <h5 className='text-white text-lg mt-3'>Freelancer</h5>
                    <h5 className='text-red-600 text-sm tracking-widest'>2020-2022</h5>
                    <h6 className='text-white text-sm text-left font-light mt-2'>Layout of single-page and multi-page websites, online stores, responsive and cross-browser layout, redesign and improvement of existing projects, revamping old websites.</h6>
                    <p className='text-zinc-400 text-sm text-left font-light mt-5'>HTML, CSS, Bootstrap 5, Java Script, Git, Figma</p>
                </div>

                <div className="flex items-start flex-col font-jost w-[320px]">
                    <img src={Studio}  className='w-[100px]'/>
                    <h5 className='text-white text-lg mt-3'>Full stack Django, React developer</h5>
                    <h5 className='text-red-600 text-sm tracking-widest'>2022-2024</h5>
                    <h6 className='text-white text-sm text-left font-light mt-2'>Full-stack development of web applications using Django and React: backend (APIs, authentication, database models), frontend (responsive UI, layout, integration), server setup and deployment.</h6>
                    <p className='text-zinc-400 text-sm text-left font-light mt-5'>Python, Django, React, HTML, CSS, TailwindCSS, Bootstrap 5, Docker, SQLite, Postgres PythonAnywhere, API development, Responsive Design, Frontend & Backend integration, Server setup and deployment</p>
                </div>

            </div>
        </>
    );
}
export default JobSection;
          
