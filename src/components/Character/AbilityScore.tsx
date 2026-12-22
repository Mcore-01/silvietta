interface AbilityScoreProps {
    ability: string;
    score: number;
    onClick: () => void;
}

function AbilityScore ({ability, score, onClick}: AbilityScoreProps) {
    return (
        <button onClick={() => onClick()} className="text-center text-2xl p-2">
            <div className="bg-background p-2 rounded-tr-sm rounded-tl-sm">{ability}</div>
            <div className="border border-icon min-w-35 h-20">{score}</div>
            <div className="relative overflow-hidden mt-2 min-h-10 flex justify-end">   
                <div className="absolute h-30 w-2 bg-background-sec -translate-7 rotate-17 border-l border-r border-icon z-10"></div>
                <div className="absolute h-30 w-5 bg-background-sec -translate-y-1 rotate-17 border-l border-r border-icon z-10"></div>
                <div className="absolute border border-icon min-h-10 w-full z-0"></div> 
            </div>
        </button>
    )
}

export default AbilityScore