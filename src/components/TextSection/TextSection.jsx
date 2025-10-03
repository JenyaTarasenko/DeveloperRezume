
import Strela from '../../assets/image/decorStrela.svg';

function TextSection({subtitle, title, description}){

    return(
        <>
            <div className="flex flex-col mt-20 md:items-center items-start gap-10 md:flex-row ">
                <div className="flex flex-col font-jost text-left">
                    <p className="text-zinc-600 text-sm tracking-widest mt-5">{subtitle}</p>
                    <h5 className="text-red-600 text-5xl uppercase sm:text-8xl max-w-[500px]">{title}</h5>
                    <h6 className="text-zinc-400 max-w-[300px] mt-5">{description}</h6>
                </div>
                <img src={Strela} alt="strela" />
            </div>
        </>
    );
}
export default TextSection;