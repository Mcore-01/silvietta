import { useTranslation } from "react-i18next"
import { createCharacter, getAllCharacter } from "../services/CharacterService"
import { useEffect, useState } from "react"
import type { Character } from "../models/Character"

function MainLayout() {
    const {t} = useTranslation() 
    const [characters, setCharacter] = useState<Character[]>([])

    useEffect(() => {
        (async() =>{
            const result = await getAllCharacter()
            setCharacter(result)
        })()
    }, [])
    const handleCreate = async() => {
        const createdCharacter = await createCharacter()
        setCharacter(prev => [...prev, createdCharacter])
    }

    return (
        <div className="flex flex-col justify-center items-center h-full">
            <button className="relative overflow-hidden min-h-20 -top-10" onClick={handleCreate}>
                <div className="absolute h-30 w-2 translate-x-3 -translate-y-7 rotate-17 border-l border-r border-icon z-10"></div>
                <div className="flex flex-col justify-center items-center bg-background-sec 
                    border border-icon p-2 pr-8 pl-8 text-3xl sm:text-4xl rounded-sm 
                    hover:bg-hover active:bg-icon">
                    {t('createCharacter')}
                </div>
            </button>
            <div>
                {characters.map((character) => (<div>{character.id}</div>) )}
            </div>
        </div>
    )
}
export default MainLayout