function ButtonLights({ link }){
    return(
        <a href={ link } 
        target="_blank"      // открытие в новой вкладке
        rel="noopener noreferrer" 
        className=''
        ><div className="flex items-center justify-center px-4 py-2 text-white rounded-full mt-[30px] font-jost font-light hover:border-red-500 border border-zinc-600" style={{width: "180px", height: "40px"}}>
            <span className="font-normal">Contact me</span>
        </div></a>
    );
}
export default ButtonLights;