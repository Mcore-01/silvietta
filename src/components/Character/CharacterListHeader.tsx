import { useState } from "react";
import SvgIcon from "../SvgIcon";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

interface CharacterListHeaderProps{
    oldName: string;
    onChangeName: (newName: string) => void;
}

function CharacterListHeader({oldName, onChangeName}: CharacterListHeaderProps){
    const [name, setName] = useState(oldName)
    const navigate = useNavigate()
    const handleOpenCharacterRegistry = () => {
        navigate('/cha-registry')
    }
    const {t} = useTranslation()
    return(
        <header className="w-full grid grid-cols-[75px_1fr_155px] grid-rows-1 bg-background-sec">
            <button className="flex justify-start items-center" onClick={() => handleOpenCharacterRegistry()}>
                <SvgIcon src={`./icons/menu.svg`} className={`w-20 h-10 bg-icon cursor-pointer`} />
            </button>
            <input className="text-center text-4xl md:text-5xl p-2 focus:outline-none" 
                value={name} 
                placeholder={t('enterName')}
                onChange={(e) => setName(e.target.value)} 
                onBlur={(e) => onChangeName(e.target.value)}/>
            <div className="flex justify-end items-center gap-2 p-1">
                <button className="bg-background h-15 pt-1">
                    <SvgIcon src={`./icons/export.svg`} className={`w-17 h-10 bg-icon cursor-pointer`} />
                </button>
                <button className="bg-background h-15 pt-1">
                    <SvgIcon src={`./icons/import.svg`} className={`w-17 h-10 bg-icon cursor-pointer`} />
                </button>
            </div>
        </header>
    )
}

export default CharacterListHeader