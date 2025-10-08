
import My from "../../assets/image/MyFase.svg";
import { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {fetchProjects} from '../../utils/api';

function ListProject(){
    const[projects, setProjects] = useState([]);
    
    useEffect(() => {
        fetchProjects()
          .then(data => {
            console.log('Данные с API:', data);
            setProjects(data); // data уже JSON
          })
          .catch(err => console.error(err));
      }, []);


    return(
        <>      
            <div id="projects" className="flex flex-wrap justify-center gap-6 p-6">
            {projects.length === 0 ? (
                    <p>Нет проектов</p>
                 ) : (projects.map((project)=>(
                    <Link key={project.id} to={`/projects/${project.slug}`}>
                    <div className="flex flex-col w-[320px] font-jost cursor-pointer transform transition-transform duration-300 hover:scale-105">

                        <img src={project.image_job} 
                        loading="lazy"  
                        className="h-[270px] object-cover"
                        alt={project.description}
                        />
                        <h5 className="text-white text-2xl mt-10 sm:mt-5 uppercase text-left"
                            style={{
                                display: "-webkit-box",
                                WebkitLineClamp: 2,   // ограничение до 2 строк
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                                textOverflow: "ellipsis"
                            }}
                            >
                            {project.name}
                        </h5>
                        <h6 className="mt-10 sm:mt-5 text-left text-zinc-400 "
                        style={{
                            display: "-webkit-box",
                            WebkitLineClamp: 4,   // ограничение до 4 строк
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                        }}
                        >
                       {project.description}
                        </h6>
                    </div>
                    </Link>
                ))
            )}
                
            </div>
        </>
    );
}
export default ListProject;




// function ListProject(){
//     const[projects, setProjects] = useState([]);

//     useEffect(()=>{
//             // fetch('https://jenyatarasenko.pythonanywhere.com/api/projects/')
//             fetch('http://127.0.0.1:8001/api/projects/')
//             .then(res =>{
//                 console.log('Status:', res.status);
//                 return res.json()
//             })
//             .then(data => setProjects(data))
//             .catch(err => console.error(err))
//         },[]);

    
//     return(
//         <div className="p-4 text-white mt-[100px]">
//                  {projects.length === 0 ? (
//                      <p>Нет проектов</p>
//                  ) : (
//                     <ul className="text-white">
//                         {projects.map((project) => (
//                                 <li key={project.id}>
//                                 <p className="text-white">{project.name}</p>
//                                 <p className="text-white">{project.description}</p>
//                                 <img src={project.image_job} />
//                                 </li>
//                         ))}
//                     </ul>
                    
//                 )}
//         </div>

//     );
           
// }
// export default ListProject;


