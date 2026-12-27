import { useTranslation } from "react-i18next"
import { createCharacter, getAllCharacter } from "../services/CharacterService"
import { useNavigate } from "react-router-dom"
import { getSelectedCharacter, setSelectedCharacter } from "../services/InitializationService"
import { useEffect } from "react"

function MainLayout() {
    useEffect(() =>{
        (async()=>{
            const characters = await getAllCharacter()
            const selectedCharacter = getSelectedCharacter()
            if(!selectedCharacter && characters.length !== 0){
                navigate(`/cha-registry`)
            }
        })()
    },[])
    const {t} = useTranslation() 
    const navigate = useNavigate()
    const handleCreate = async() => {
        const createdCharacter = await createCharacter()
        setSelectedCharacter(createdCharacter.id)
        navigate(`/cha-list/${createdCharacter.id}`)
    }

    return (
        <div className="flex flex-col justify-center items-center w-full h-full">
            <button className="relative overflow-hidden min-h-20 -top-10" onClick={handleCreate}>
                <div className="absolute h-30 w-2 translate-x-3 -translate-y-7 rotate-17 border-l border-r border-icon z-10"></div>
                <div className="flex flex-col justify-center items-center bg-background-sec 
                    border border-icon p-2 pr-8 pl-8 text-3xl sm:text-4xl rounded-sm 
                    hover:bg-hover active:bg-icon">
                    {t('createCharacter')}
                </div>
            </button>
        </div>
    )
}
export default MainLayout