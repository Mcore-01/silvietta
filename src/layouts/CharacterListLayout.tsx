import { useEffect, useState } from "react";
import AbilityScore from "../components/Character/AbilityScore";
import RoundedInput from "../components/RoundedInput";
import SplitBar from "../components/SplitBar";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { editCharacter, getCharacterById } from "../services/CharacterService";
import type { Character } from "../models/Character";
import ModalAbilityScore from "../components/Character/ModalAbilityScore";
import type { Ability } from "../components/Character/Ability";
import Spinner from "../components/Spinner";
import NotFound from "../components/NotFound";
import CharacterListHeader from "../components/Character/CharacterListHeader";

function CharacterListLayout(){
    const [character, setCharacter] = useState<Character>()
    const [loading, setLoading] = useState(true)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [modalAbilitySettings, setModalAbilitySettings] = useState<Ability>({label: "", ability: "", score: 0})
    const { id } = useParams<'id'>()
    const { t } = useTranslation()

    useEffect(() => {
        if(!id){
            setLoading(false)
            return
        }
        setLoading(true);

        fetchCharacterAsync(id)
    }, [id])

    const fetchCharacterAsync = async(id: string) =>{
        try{
            const result = await getCharacterById(id)
            if(result)
                setCharacter(result)
        }
        finally{
            setLoading(false)
        }
    }

    if(loading) return (<Spinner />)
    if(!character) return (<NotFound />)
    
    const handleChangeProperty = async (field: string, value: number | string) => {
        if (!character) 
            return
        const updated = { ...character, [field]: value }
        setCharacter(updated)       
        await editCharacter(updated)
    }

    const handleChangeState = (state: string, value: number) =>{
        handleChangeProperty(state, value)
    }

    const handleClickAbility = (ability: string, value: number, label: string) =>{
        setModalAbilitySettings({label: label, ability: ability, score: value})
        setIsModalOpen(true)
    }

    return (
        <section className="text-icon">
            <CharacterListHeader oldName={character.name} onChangeName={(newName) => handleChangeProperty('name', newName)} />
            <div className="grid grid-cols-[6.5fr_3.5fr] gap-4 bg-background-sec p-2">
                <div className="grid grid-cols-3 gap-x-5 gap-y-3">
                    <AbilityScore ability={t('dexterity')} score={character.dexterity} onClick={() => handleClickAbility('dexterity', character.dexterity, t('dexterity'))}/>
                    <AbilityScore ability={t('strength')} score={character.strength} onClick={() => handleClickAbility('strength', character.strength, t('strength'))}/>
                    <AbilityScore ability={t('intelligence')} score={character.intelligence} onClick={() => handleClickAbility('intelligence', character.intelligence, t('intelligence'))}/>
                    <AbilityScore ability={t('wisdom')} score={character.wisdom} onClick={() => handleClickAbility('wisdom', character.wisdom, t('wisdom'))}/>
                    <AbilityScore ability={t('constitution')} score={character.constitution} onClick={() => handleClickAbility('constitution', character.constitution, t('constitution'))}/>
                    <AbilityScore ability={t('charisma')} score={character.charisma} onClick={() => handleClickAbility('charisma', character.charisma, t('charisma'))}/>
                </div>
                <button>
                    <img src={character.avatar} alt="Изображение персонажа" className="h-full border border-icon"/>
                </button>
            </div>
            <div className="grid grid-cols-3 grid-rows-1 gap-3 bg-background-sec p-2">
                <section className="flex flex-col gap-2">
                    <h2 className="text-center text-fg-title text-base sm:text-lg md:text-2xl lg:text-3xl bg-bg-title rounded-tl-lg rounded-tr-lg">{t('dodgeAndDefense')}</h2>
                    <div className="flex gap-2 h-full">
                        <div className="flex rounded-bl-2xl border border-stats-border overflow-hidden p-1 pt-0 bg-roundedinput">
                            <RoundedInput label={t('dodge')} value={character.dodge} onChange={(changedState) => {handleChangeState("dodge", changedState)}} />
                        </div>
                        <div className="flex rounded-br-2xl border border-stats-border overflow-hidden p-1 pt-0 bg-roundedinput">
                            <RoundedInput label={t('armorClass')} value={character.protectionClass} onChange={(changedState) => {handleChangeState("protectionClass", changedState)}} />
                        </div>
                    </div>
                </section>
                <section className="flex flex-col gap-2">
                    <h2 className="text-center text-fg-title text-base sm:text-lg md:text-2xl lg:text-3xl bg-bg-title rounded-tl-lg rounded-tr-lg">{t('health')}</h2>
                    <div className="flex rounded-bl-2xl rounded-br-2xl overflow-hidden border border-stats-border p-1 pt-0 bg-roundedinput">
                        <div className="flex -mt-2.5">
                            <RoundedInput label={t('currentHP')} value={character.currentHp} onChange={(changedState) => { handleChangeState("currentHp", changedState) }} />
                        </div>
                        <div className="w-0.75 bg-icon m-1" />
                        <div className="-mt-2.5">
                            <RoundedInput label={t('temporaryHP')} value={character.temporaryHp} reverseRoundedAngle onChange={(changedState) => { handleChangeState("temporaryHp", changedState) }} />
                            <div className="-mt-3.5">
                                <RoundedInput label={t('maximumHP')} value={character.maxHp} reverseRoundedAngle onChange={(changedState) => { handleChangeState("maxHp", changedState) }} />
                            </div>
                        </div>
                    </div>
                </section>
                <section className="flex gap-2">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-center text-fg-title text-base sm:text-lg md:text-2xl lg:text-3xl bg-bg-title rounded-tl-lg rounded-tr-lg">{t('speed')}</h2>
                        <div className="flex h-full rounded-bl-2xl rounded-br-2xl overflow-hidden border border-stats-border p-1 bg-roundedinput">
                            <RoundedInput value={character.speed} onChange={(changedState) => { handleChangeState("speed", changedState) }} />
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h2 className="text-center text-fg-title text-base sm:text-lg md:text-2xl lg:text-3xl bg-bg-title rounded-tl-lg rounded-tr-lg">{t('proficiencyBonus')}</h2>
                        <div className="flex h-full rounded-bl-2xl rounded-br-2xl overflow-hidden border border-stats-border p-1 bg-roundedinput">
                            <RoundedInput value={character.proficiencyBonus} onChange={(changedState) => { handleChangeState("proficiencyBonus", changedState) }} />
                        </div>
                    </div>
                </section>
            </div>
            {isModalOpen && 
                <ModalAbilityScore 
                    ability={modalAbilitySettings}
                    onClose={() => {setIsModalOpen(false); console.log(modalAbilitySettings)}} 
                    onConfirm={(newScore) => { setIsModalOpen(false); handleChangeProperty(modalAbilitySettings.ability, newScore)}}>
                </ModalAbilityScore>
            }
        </section>
    )
}

export default CharacterListLayout