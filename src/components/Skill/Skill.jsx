import Card1 from '../../assets/image/back1.svg';
import Card4 from '../../assets/image/back.svg';
import Card2 from '../../assets/image/react.svg';
import Card3 from '../../assets/image/git.svg';

function Skill(){

    return(
        <>
            <div className="flex md:flex-row flex-col items-center justify-center mt-20 gap-10">
                {/* column  1*/}
                <div className="flex flex-col gap-10">
                    {/* card */ }
                    <div className="flex flex-row font-jos w-[300px] gap-5">
                        <div className="flex flex-col gap-2">
                            <img src={Card1 } className='w-[40px]'/>
                            <p className="text-red-600 uppercase text-xs font-medium">django</p>
                        </div>
                        <h6 className='text-white text-sm text-left'>I develop robust APIs and backend solutions using Django and the Django REST Framework (DRF).</h6>
                    </div>
                    {/* card */ }

                      {/* card */ }
                      <div className="flex flex-row font-jos w-[300px] gap-5">
                        <div className="flex flex-col gap-2">
                            <img src={Card2} className='w-[90px]'/>
                            <p className="text-red-600 uppercase text-xs font-medium">react</p>
                        </div>
                        <h6 className='text-white text-sm text-left'>I create responsive interfaces with React, integrating APIs and using modern tools like Tailwind CSS and Bootstrap 5 for fast and adaptive design.</h6>
                    </div>
                    {/* card */ }

                    
                </div>
                {/* column  1*/}

                  {/* column  1*/}
                <div className="flex flex-col gap-10">
                    {/* card */ }
                    <div className="flex flex-row font-jos w-[300px] gap-5">
                        <div className="flex flex-col items-center gap-2">
                            <img src={Card4} className='w-[40px]'/>
                            <p className="text-red-600 uppercase text-xs font-medium">CI/CD</p>
                        </div>
                        <h6 className='text-white text-sm text-left'>I use Docker to deploy projects on PythonAnywhere, Render, and Vercel, confidently managing servers</h6>
                    </div>
                    {/* card */ }

                      {/* card */ }
                      <div className="flex flex-row font-jos w-[300px] gap-5">
                        <div className="flex flex-col gap-2 items-center">
                            <img src={Card3} className='w-[90px]'/>
                            <p className="text-red-600 uppercase text-xs font-medium">git</p>
                        </div>
                        <h6 className='text-white text-sm text-left'>I use GitHub for version control and project collaboration, and I handle deployment to hosting platforms such as PythonAnywhere.</h6>
                    </div>
                    {/* card */ }

                    
                </div>
                {/* column  1*/}
            </div>
        </>
    );
}
export default Skill;