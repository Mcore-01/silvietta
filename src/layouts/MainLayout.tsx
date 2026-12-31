import { useTranslation } from "react-i18next"
import { createCharacter } from "../services/CharacterService"
import { useNavigate } from "react-router-dom"
import { getSelectedCharacter, setSelectedCharacter } from "../services/InitializationService"

function MainLayout() {
    const {t} = useTranslation() ;
    const navigate = useNavigate();
    const selectedCharacter = getSelectedCharacter();

    const handleCreate = async() => {
        const createdCharacter = await createCharacter();
        setSelectedCharacter(createdCharacter.id);
        navigate(`/cha-list/${createdCharacter.id}`);
    };

    return (
        <div className="flex flex-col justify-center items-center w-full h-full bg-bg-secondary">
            <button type="button" className="relative overflow-hidden w-100 min-h-20 -top-10 cursor-pointer" onClick={handleCreate}>
                <span className="absolute block h-30 w-2 translate-x-3 -translate-y-7 rotate-17 border-l border-r border-color-primary z-10"></span>
                <span className="flex flex-col justify-center items-center bg-bg-secondary 
                    border border-color-primary p-2 pr-8 pl-8 text-3xl sm:text-4xl rounded-sm 
                    hover:bg-hover active:bg-color-primary">
                    {t('createCharacter')}
                </span>
            </button>
            {selectedCharacter &&
                <button type="button" className="relative overflow-hidden w-100 min-h-20 -top-10" onClick={() => navigate(`/cha-registry`)}>
                    <span className="absolute block h-30 w-2 translate-x-95 -translate-y-7 -rotate-17 border-l border-r border-color-primary z-10"></span>
                    <span className="flex flex-col justify-center items-center bg-bg-secondary 
                        border border-color-primary p-2 pr-8 pl-8 text-3xl sm:text-4xl rounded-sm 
                        hover:bg-hover active:bg-color-primary">
                        {t('characterRegistry')}
                    </span>
                </button>
            }
        </div>
    )
}
export default MainLayout