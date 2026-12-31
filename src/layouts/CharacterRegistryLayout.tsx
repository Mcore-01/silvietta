import { useEffect, useState } from "react"
import type { Character } from "../models/Character"
import { createCharacter, deleteCharacter, editCharacter, getAllCharacter } from "../services/CharacterService"
import { deleteSelectedCharacter, getSelectedCharacter, setSelectedCharacter } from "../services/InitializationService"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom"
import SvgIcon from "../components/SvgIcon"
import { useConfirm } from "../providers/ConfirmProvider"

function CharacterRegistryLayout(){
    const [characters, setCharacters] = useState<Character[]>([]);
    const [editingCharacter, setEditingCharacter] = useState<Character | null>(null);
    const {t} = useTranslation();
    const navigate = useNavigate();
    const {confirm} = useConfirm();

    const handleCreateCharacter = async() => {
        try {
            const createdCharacter = await createCharacter();
            setCharacters(prev => [...prev, createdCharacter]);    
        } 
        catch (error) {
            console.error(error);    
        }
    };

    const handleDeleteCharacter = async(id: string) => {
        if (!await confirm(t('deleteCharacterQuestion'))) {
            return;
        }
        
        try {
            setCharacters(prev => prev.filter(character => character.id !== id));

            if(id === getSelectedCharacter()){
                deleteSelectedCharacter();
            }
            await deleteCharacter(id);    
        } 
        catch (error) {
            console.error(error);    
        }
    };

    const handleToggleCharacterNote = (characterId: string) => {
        if(editingCharacter && editingCharacter.id === characterId){
            setEditingCharacter(null);
            return;
        } 

        const currentCharacter = characters.find((character) => character.id === characterId);
        if(!currentCharacter){
            return;
        }
        setEditingCharacter(currentCharacter);
    };

    const handleChangeNote = async() =>{
        if(!editingCharacter){
            return;
        }

        try {
            setCharacters(prev  => 
                prev.map(character => character.id === editingCharacter.id ? editingCharacter :  character)
            );
            await editCharacter(editingCharacter);
        } 
        catch (error) {
            console.error(error);
        }
    };

    const handleOpenCharacter = (id: string) => {
        setSelectedCharacter(id);
        navigate(`/cha-list/${id}`);
    };

    useEffect(()=>{
        (async() => {
            try {
                const res = await getAllCharacter();
                setCharacters(res);
            } 
            catch (error) {
                console.error(error);      
            }
        })();
    }, []);

    return (
        <section className="h-full flex flex-col gap-2 bg-bg-secondary p-2">
            <h1 className="bg-bg-secondary text-center text-5xl pb-2">{t('characterRegistry')}</h1>
            <ul className="flex flex-col gap-3 bg-bg-secondary">
                {characters.map((character) => (
                    <li key={character.id} className="flex flex-col gap-2">
                        <div className="flex gap-1 justify-between bg-bg-primary p-2 cursor-pointer" onClick={(e) => {if(e.target === e.currentTarget) handleOpenCharacter(character.id)}}>
                            <div className="flex gap-2 justify-center items-center" onClick={() => handleOpenCharacter(character.id)}>
                                <div className="w-2.5 h-full border border-color-primary bg-bg-secondary"></div>
                                <h2 className="text-3xl">{character.name === "" ? t('unnamed') : character.name}</h2>  
                            </div>  
                            <div className="flex gap-2">
                                <button type="button" onClick={() => handleDeleteCharacter(character.id)}>
                                    <SvgIcon src={`./icons/bucket.svg`} className={`w-8 h-8 bg-color-primary cursor-pointer`} />
                                </button>
                                <button type="button" onClick={() => handleToggleCharacterNote(character.id)}>
                                    {editingCharacter?.id === character.id ? <SvgIcon src={`./icons/arrow_bot.svg`} className={`w-9 h-9 bg-color-primary cursor-pointer`} /> :
                                    <SvgIcon src={`./icons/arrow_top.svg`} className={`w-9 h-9 bg-color-primary cursor-pointer`} />}
                                </button>
                            </div>
                        </div>
                        {editingCharacter && editingCharacter.id === character.id &&
                            <textarea className="w-full bg-bg-primary text-[20px] pl-1 pr-1" 
                            value={editingCharacter.notes}
                            onChange={(e) => {setEditingCharacter({... editingCharacter, notes: e.target.value})}} 
                            onBlur={handleChangeNote} />
                        }
                    </li>))
                }
            </ul>
            <button type="button" onClick={handleCreateCharacter} className="flex justify-between items-center text-3xl p-2 bg-bg-primary cursor-pointer">
                <span className="text-muted">{t("createCharacter")}</span>
                <SvgIcon src={`./icons/add.svg`} className={`w-8 h-8 bg-muted cursor-pointer`} />
            </button>
        </section>
    )
}

export default CharacterRegistryLayout;