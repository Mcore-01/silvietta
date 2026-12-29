import { useEffect, useState } from "react";

interface RoundedInputProps{
    label?: string;
    value: number;
    reverseRoundedAngle?: boolean;
    min?: number;
    max?: number;
    withPlus?: boolean;
    onChange: (changedValue: number) => void;
}

function RoundedInput({label, value, min = 0, max = 100, withPlus = false, reverseRoundedAngle, onChange}: RoundedInputProps){
    const [text, setText] = useState(String(value));
    const [focused, setFocused] = useState(false);

    useEffect(() => {
        if(!focused){
            setText(String(value));
        }
    }, [value, focused]);

    return (
        <div className="grid grid-cols-1 grid-rows-[min-content_1fr] bg-roundedinput text-sm sm:text-base md:text-lg lg:text-2xl text-center p-1">
            <div className={`${label ? "block" : "hidden"}`}>{label}</div>
            <input inputMode="numeric" className={`row-start-2 bg-background-sec border border-icon focus:outline-none focus:border-hover ${reverseRoundedAngle ? 
                    "rounded-tr-lg rounded-bl-lg" : "rounded-tl-lg rounded-br-lg"} text-center text-3xl`} 
                value={withPlus && !focused ? `${Number(text) > 0 ? '+' : ''}${text}`: text}
                onChange={(e) => { 
                    const currentText = e.target.value; 
                    
                    if (!/^-?\d*$/.test(currentText)){
                        return;
                    }

                    if(currentText === "" || currentText ==="-"){
                        setText(currentText)
                        return;
                    }

                    let num = Number(currentText)
                    if(num > max){
                        num = max;
                    }

                    setText(String(num))
                    onChange(num);
                }}
                onBlur={(e) => {
                    const currentText = e.target.value;

                    let num = currentText === "" || currentText === "-" ? min : Number(currentText);
                    if (num < min) {
                        num = min;
                    }

                    setText(String(num));
                    onChange(num);
                    setFocused(false);
                }}
                onFocus={() => setFocused(true)}/>
        </div>
    )
}

export default RoundedInput