import { useEffect, useState } from "react";
import useDebounce from "../callbacks/useDebounce";

interface RoundedInputProps{
    label?: string;
    value: number;
    reverseRoundedAngle?: boolean;
    min?: number;
    max?: number;
    onChange: (changedValue: number) => void;
}
function RoundedInput({label, value, min = 0, max = 100, reverseRoundedAngle: reverseRoundedAngle, onChange}: RoundedInputProps){
    const [inputText, setInputText] = useState(value);
    const debouncedInputText = useDebounce(inputText, 500)
    useEffect(() => {
        onChange(Number(debouncedInputText))
    }, [debouncedInputText]);

    return (
        <div className="grid grid-cols-1 grid-rows-[min-content_1fr] bg-roundedinput text-sm sm:text-base md:text-lg lg:text-2xl text-center p-1">
            <div className={`${label ? "block" : "hidden"}`}>{label}</div>
            <input className={`row-start-2 bg-background-sec border border-icon ${reverseRoundedAngle ? 
                "rounded-tr-lg rounded-bl-lg" : "rounded-tl-lg rounded-br-lg"} text-center text-3xl`} 
                value={inputText}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => { 
                    e.target.value = e.target.value.replace(/\D/g, ''); 
                    if(Number(e.target.value) < min)
                        e.target.value = min.toString();
                    if(Number(e.target.value) >= max)
                        e.target.value = max.toString();
                    setInputText(Number(e.target.value));
                }}/>
        </div>
    )
}

export default RoundedInput