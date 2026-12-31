interface SplitBarProps{
    title?: string;
}
function SplitBar ({title}: SplitBarProps){
    return (
        <div className="relative overflow-hidden w-full min-h-10 flex justify-end">   
            <div className="absolute h-30 w-2 bg-bg-secondary -translate-7 rotate-17 border-l border-r border-color-primary z-10"></div>
            <div className="absolute h-30 w-5 bg-bg-secondary -translate-y-1 rotate-17 border-l border-r border-color-primary z-10"></div>
            <div className="absolute border border-color-primary min-h-10 w-full flex justify-center items-center text-2xl z-0"></div> 
            <div className="absolute min-h-10 w-full -translate-x-4 flex justify-center items-center text-2xl z-0">{title}</div> 
        </div>
    )
}

export default SplitBar