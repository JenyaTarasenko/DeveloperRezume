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
            <div className='text-white mt-20'>
                <img src={project.image_job} />
                <p className='text-white'>{project.name}</p>
                <p className='text-white'>{project.description}</p>
            </div>
        </>
    );
}
export default DetailList;