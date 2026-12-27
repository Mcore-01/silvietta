import { useEffect, useState } from "react";

function useDebounce (value: string | number, delay: number) {
    const [debounceValue, setDebounceValue] = useState<string | number>("")
    
    useEffect(()=>{
        const timeout = setTimeout(()=>{
            setDebounceValue(value)
        }, delay)

        return () => clearTimeout(timeout)
    },[value])

    return debounceValue
}   

export default useDebounce 