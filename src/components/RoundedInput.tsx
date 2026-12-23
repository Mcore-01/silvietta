interface RoundedInputProps{
    label?: string;
    value: number;
    reverseRoundedAngle?: boolean;
    onChange: (changedValue: number) => void;
}
function RoundedInput({label, value, reverseRoundedAngle: reverseRoundedAngle, onChange}: RoundedInputProps){
    return (
        <div className="grid grid-cols-1 grid-rows-[fit-content()_1fr] w-full bg-roundedinput text-sm sm:text-base md:text-lg lg:text-2xl text-center p-2">
            <div className={`${label ? "" : "hidden"} max-h-fit`}>{label}</div>
            <input className={`w-full h-full bg-background-sec border border-icon ${reverseRoundedAngle ? 
                "rounded-tr-lg rounded-bl-lg" : "rounded-tl-lg rounded-br-lg"} text-center text-4xl p-2`} 
                value={value}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => { e.target.value = e.target.value.replace(/\D/g, ''); 
                onChange(e.target.value as unknown as number)}}/>
        </div>
    )
}

export default RoundedInput