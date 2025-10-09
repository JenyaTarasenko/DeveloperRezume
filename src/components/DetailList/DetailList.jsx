import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProjectBySlug } from '../../../src/utils/api';



function DetailList(){

    const{slug}= useParams();
    const[project, setProject]= useState(null);
    const [error, setError] = useState(null);

    // useEffect(() => {
    //     fetchProjectBySlug(slug)
    //       .then(data => {
    //         if (data) setProject(data);
    //         else setError('Проект не найден');
    //       })
    //       .then(data => {
    //         console.log("Получено:", data);  // 👈 проверим что приходит
    //         if (data) setProject(data);
    //         else setError('Проект не найден');
    //       })
    //       .catch(err => {
    //         console.error(err);
    //         setError('Ошибка загрузки проекта');
    //       });
    // }, [slug]);

    useEffect(() => {
        fetchProjectBySlug(slug)
          .then(data => {
            console.log("Данные с API:", data); // <-- проверка
            if (data) setProject(data);
            else setError('Проект не найден');
          })
          .catch(err => {
            console.error(err);
            setError('Ошибка загрузки проекта');
          });
    }, [slug]);

    // useEffect(() => {
    //     fetch(`http://127.0.0.1:8001/api/projects/${slug}/`)
    //     .then(res => res.json())
    //     .then(data => setProject(data));
    // }, [slug])
      

    if (error) return <div>{error}</div>
    if (!project) return <div>Загрузка</div>

    return(
        <>
            <div className='flex flex-row gap-5 justify-center mt-[100px] flex-wrap'>
              <div className='flex flex-col text-left'>
                <h1 className="text-white text-5xl uppercase sm:text-8xl max-w-[500px]">{project.name}</h1>
                <h2 className='text-zinc-400 max-w-[400px] mt-5'>{project.description}</h2>
                <div>
              <a 
                href={project.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className=''
              >
                <div className="flex items-center justify-center px-4 py-2 text-white rounded-full mt-[30px] font-jost font-light hover:border-red-500 border border-white" style={{width: "180px", height: "40px"}}>
                  <span className="font-normal">View project</span>
                </div>
              </a>
            </div>
                <div className='flex flex-col flex-wrap mt-10 gap-10'>
                      {/* Карта 1 */}
                      <div className="flex flex-row w-[320px] gap-5 font-jost items-center">
                            <p className="text-red-600 text-5xl">100%</p>
                            <h5 className="text-white text-left text-sm">
                              I bring all projects to completion
                            </h5>
                        </div>

                        {/* Карта 2 */}
                        <div className="flex flex-row w-[320px] gap-5 font-jost items-center">
                            <p className="text-red-600 text-5xl">24/7</p>
                            <h5 className="text-white text-left text-sm">
                              I am always in touch and ready to help.
                            </h5>
                        </div>

                        {   /* Карта 3 */}
                        <div className="flex flex-row w-[320px] gap-5 font-jost items-center">
                            <p className="text-red-600 text-5xl">100%</p>
                            <h5 className="text-white text-left text-sm">
                              I complete all projects I work on on time.
                            </h5>
                        </div>
                </div>
              </div>
              <img src={project.image_job} className="w-full max-w-[700px] h-auto px-1 md:px-10 object-cover "/>
            </div>
              
    
        </>
    );
}
export default DetailList;