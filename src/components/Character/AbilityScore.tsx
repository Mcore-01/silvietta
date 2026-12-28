import SplitBar from "../SplitBar";

interface AbilityScoreProps {
    ability: string;
    score: number;
    onClick: () => void;
}

function AbilityScore ({ability, score, onClick}: AbilityScoreProps) {
    const getModifier = (score: number) => Math.floor((score-10) / 2)
    return (
        <button type="button" onClick={() => onClick()} className="flex flex-col justify-between text-center text-base sm:text-lg md:text-2xl lg:text-3xl overflow-hidden cursor-pointer">
            <div>
                <div className="bg-bg-title text-fg-title rounded-tr-sm rounded-tl-sm p-2">{ability}</div>
                <div className="max-w-full min-h-25 flex justify-center items-center border border-icon text-5xl mb-2">{getModifier(score)}</div>
            </div>
            <SplitBar title={score.toString()}/>
        </button>
    )
}

export default AbilityScore