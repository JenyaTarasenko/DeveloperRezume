import Search from '../../assets/image/search1.svg';
import Idea from '../../assets/image/neuro.svg';
import Feach from '../../assets/image/neuro2.svg';
import Bug from '../../assets/image/bug.svg';



function WorkProcess(){

    return(
        <>
            <div className="flex flex-wrap justify-center gap-6 mt-20">

                <div className="flex flex-col w-[300px] h-[200px] border-white border-2 transform transition-transform duration-300 hover:scale-105">
                    <img src={Idea} className='w-[50px] p-2' loading="lazy" />
                    <h5 className="text-zinc-400 text- text-left mt-1 pl-2 w-[300px]">Idea and planning</h5>
                    <h6 className="text-zinc-600 text- text-left mt-5 pl-2 w-[250px]">At I define the project goals, formulate the concept and plan the tasks.</h6>
                </div>

                <div className="flex flex-col w-[300px] h-[200px] border-white border-2 transform transition-transform duration-300 hover:scale-105">
                    <img src={Search} className='w-[50px] p-2' loading="lazy" />
                    <h5 className="text-zinc-400 text- text-left mt-1 pl-2 w-[300px]">Search documentation and examples</h5>
                    <h6 className="text-zinc-600 text- text-left mt-5 pl-2 w-[250px]">I study technologies, best practices, and ready-made solutions to choose the optimal approach.</h6>
                </div>

                <div className="flex flex-col w-[300px] h-[200px] border-white border-2 transform transition-transform duration-300 hover:scale-105">
                    <img src={Feach} className='w-[50px] p-2' loading="lazy" />
                    <h5 className="text-zinc-400 text- text-left mt-1 pl-2 w-[300px]">Diving deeper into the project</h5>
                    <h6 className="text-zinc-600 text- text-left mt-5 pl-2 w-[250px]">I communicate with the client and the team and finalize all the features.</h6>
                </div>

                <div className="flex flex-col w-[300px] h-[200px] border-white border-2	transform transition-transform duration-300 hover:scale-105">
                    <img src={Bug} className='w-[50px] p-2' loading="lazy" />
                    <h5 className="text-zinc-400 text- text-left mt-1 pl-2 w-[300px]">Testing and debugging</h5>
                    <h6 className="text-zinc-600 text- text-left mt-5 pl-2 w-[250px]">Test the project's performance on all devices, fix errors, and optimize performance.</h6>
                </div>
            </div>
        </>
    );
}
export default WorkProcess;
