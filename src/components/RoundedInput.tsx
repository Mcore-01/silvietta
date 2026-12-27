import { useEffect, useRef, useState } from "react";
import useDebounce from "../callbacks/useDebounce";

interface RoundedInputProps{
    label?: string;
    value: number;
    reverseRoundedAngle?: boolean;
    min?: number;
    max?: number;
    withPlus?: boolean
    onChange: (changedValue: number) => void;
}

function RoundedInput({label, value, min = 0, max = 100, withPlus = false, reverseRoundedAngle, onChange}: RoundedInputProps){
    const [inputText, setInputText] = useState(value);
    const [focused, setFocused] = useState(false);
    const debouncedInputText = useDebounce(inputText, 500)
    const isFirst = useRef(true)

    useEffect(() => {
        if(isFirst.current){
            isFirst.current = false;
            return
        }

        onChange(Number(debouncedInputText))
    }, [debouncedInputText]);

    return (
        <div className="grid grid-cols-1 grid-rows-[min-content_1fr] bg-roundedinput text-sm sm:text-base md:text-lg lg:text-2xl text-center p-1">
            <div className={`${label ? "block" : "hidden"}`}>{label}</div>
            <input className={`row-start-2 bg-background-sec border border-icon ${reverseRoundedAngle ? 
                "rounded-tr-lg rounded-bl-lg" : "rounded-tl-lg rounded-br-lg"} text-center text-3xl`} 
                value={withPlus && !focused ? `+${inputText}` : inputText}
                onChange={(e) => { 
                    let currentInputText = Number(e.target.value.replace(/\D/g, '')); 
                    if(currentInputText > max){
                        currentInputText = max;
                    }
                    setInputText(currentInputText);
                }}
                onBlur={(e) => {
                    let currentInputText = Number(e.target.value.replace(/\D/g, '')); 
                    if(currentInputText < min){
                        currentInputText = min;
                    }
                    setInputText(currentInputText);
                    setFocused(false)
                }}
                onFocus={() => {
                    setFocused(true)
                }}/>
        </div>
    )
}

export default RoundedInput