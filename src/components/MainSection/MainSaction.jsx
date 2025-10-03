
import ButtonLights from '../ButtonLights/ButtonLights';
import Fase from '../../assets/image/MyFase.svg'


function MainSection(){
    const telegramLink = "https://t.me/jenyatarsenko";
    return(
            <div className="flex flex-col lg:flex-row mt-[150px] sm:mt-[50px]">

                <div className="flex flex-col lg:h-[400px] h-auto justify-start lg:justify-between font-jost text-left w-full">
                    <h1 className="text-white text-5xl uppercase sm:text-8xl ">Full stack<br />developer</h1>
                    <div>
                        <h2 className="text-white text-sm mt-10 sm:mt-2">Hi, my name is Jenya, I am a full-cycle developer.</h2>
                        <h3 className="text-sm text-zinc-400 mt-2 max-w-[300px]">I create simple solutions such as landing pages, as well as complex, high-load websites for your business using Django React</h3>
                    </div>
                    <div className='hidden md:block'>
                        <ButtonLights  link={telegramLink}/>
                    </div>

                </div>

                <div className="flex flex-col font-jost text-left ">
                    <img src={Fase} loading="lazy" />
                    <h4 className="text-red-600 text-5xl uppercase sm:text-8xl">React<br />django</h4>
                    <div className='block md:hidden'>
                        <ButtonLights  link={telegramLink}/>
                    </div>
                </div>

            </div>

    );
}
export default MainSection;