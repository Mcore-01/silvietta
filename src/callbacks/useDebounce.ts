import { useEffect, useState } from "react";

function useDebounce<TValue> (value: TValue, delay: number) {
    const [debounceValue, setDebounceValue] = useState<TValue>()
    
    useEffect(()=>{
        const timeout = setTimeout(()=>{
            setDebounceValue(value)
        }, delay)

        return () => clearTimeout(timeout)
    },[value])

    return debounceValue
}   

export default useDebounce 