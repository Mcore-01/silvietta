import SvgIcon from "../SvgIcon";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

interface CharacterHeaderProps{
    characterName: string;
    onChangeName: (newName: string) => void;
}

function CharacterHeader({characterName, onChangeName}: CharacterHeaderProps){
    const navigate = useNavigate();
    const handleOpenCharacterRegistry = () => {
        navigate('/cha-registry');
    };
    const {t} = useTranslation();

    return(
        <header className="grid grid-cols-[100px_1fr_100px] grid-rows-1 w-full bg-bg-secondary">
            <button type="button" className="flex justify-start items-center" onClick={handleOpenCharacterRegistry}>
                <SvgIcon src={`./icons/menu.svg`} className={`w-20 h-10 bg-color-primary cursor-pointer hover:bg-hover`} />
            </button>
            <input className="text-center text-4xl md:text-5xl p-1 focus:outline-none border-b border-bg-secondary focus:border-color-primary" 
                value={characterName} 
                placeholder={t('enterName')}
                onChange={(e) => onChangeName(e.target.value)}/>
        </header>
    )
}

export default CharacterHeader