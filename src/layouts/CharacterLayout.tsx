import { useEffect, useRef, useState } from "react";
import AbilityScore from "../components/Character/AbilityScore";
import RoundedInput from "../components/RoundedInput";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { editCharacter, getCharacterById } from "../services/CharacterService";
import type { Character } from "../models/Character";
import ModalAbilityScore from "../components/Character/ModalAbilityScore";
import type { Ability } from "../components/Character/Ability";
import Spinner from "../components/Spinner";
import NotFound from "../components/NotFound";
import CharacterHeader from "../components/Character/CharacterHeader";
import useDebounce from "../callbacks/useDebounce";
import ModalAvatar from "../components/Character/ModalAvatar";
import { CURRENT_HP_MIN, DODGE_MAX, DODGE_MIN, MAX_HP_MAX, PROFICIENCY_BONUS_MAX, PROFICIENCY_BONUS_MIN, 
    PROTECTION_CLASS_MAX, PROTECTION_CLASS_MIN, SPEED_MAX, SPEED_MIN, TEMPORARY_HP_MAX, TEMPORARY_HP_MIN } from "../constants/StatLimits";
import { useNotify } from "../providers/NotificationProvider";

function CharacterLayout(){
    const [character, setCharacter] = useState<Character>();
    const [loading, setLoading] = useState(true);
    const [editingAbility, setEditingAbility] = useState<Ability | null>(null);
    const [isModalAvatarOpen, setIsModalAvatarOpen] = useState(false);
    const { id } = useParams<'id'>();
    const { t } = useTranslation();
    const { notify } = useNotify();
    const debouncedCharacter = useDebounce(character, 500);
    const isFirst = useRef(true);

    useEffect(() => {
        if(!id){
            setLoading(false);
            return;
        }
        setLoading(true);

        (async(id: string) =>{
            try{
                const result = await getCharacterById(id);
                if(result)
                    setCharacter(result);
            }
            catch(error){
                console.error(error);
                notify({title: t('characterLoadingError.title'), description: t('characterLoadingError.description')});
            }
            finally{
                setLoading(false);
            }
        })(id);

    }, [id]);

    useEffect(() => {
        (async() => {
            if(debouncedCharacter){
                if(isFirst.current){
                    isFirst.current = false;
                    return;
                }
                try {
                    await editCharacter(debouncedCharacter);
                } catch (error) {
                    console.error(error); 
                }
            }
                
        })()
    }, [debouncedCharacter]);

    if(loading) return (<Spinner />)
    if(!character) return (<NotFound />)
    
    const handleChangeProperty = (field: string, value: number | string) => {
        if (!character) 
            return;
        
        const updated = { ...character, [field]: value };
        setCharacter(updated);
    };

    const handleClickAbility = (ability: string, score: number, label: string) =>{
        setEditingAbility({ability, score, label});
    };

    return (
        <section className="text-color-primary">
            <CharacterHeader characterName={character.name} onChangeName={(newName) => handleChangeProperty('name', newName)} />
            <div className="grid grid-cols-[6.5fr_3.5fr] gap-4 bg-bg-secondary p-2">
                <div className="grid grid-cols-3 gap-x-5 gap-y-3">
                    <AbilityScore ability={t('dexterity')} score={character.dexterity} onClick={() => handleClickAbility('dexterity', character.dexterity, t('dexterity'))}/>
                    <AbilityScore ability={t('strength')} score={character.strength} onClick={() => handleClickAbility('strength', character.strength, t('strength'))}/>
                    <AbilityScore ability={t('intelligence')} score={character.intelligence} onClick={() => handleClickAbility('intelligence', character.intelligence, t('intelligence'))}/>
                    <AbilityScore ability={t('wisdom')} score={character.wisdom} onClick={() => handleClickAbility('wisdom', character.wisdom, t('wisdom'))}/>
                    <AbilityScore ability={t('constitution')} score={character.constitution} onClick={() => handleClickAbility('constitution', character.constitution, t('constitution'))}/>
                    <AbilityScore ability={t('charisma')} score={character.charisma} onClick={() => handleClickAbility('charisma', character.charisma, t('charisma'))}/>
                </div>
                <button type="button" onClick={() => setIsModalAvatarOpen(true)}>
                    <img src={character.avatar || undefined} alt={t('characterImage')} className="h-full border border-color-primary flex justify-center items-center"/>
                </button>
            </div>
            <div className="grid grid-cols-3 grid-rows-1 gap-3 bg-bg-secondary p-2">
                <section className="flex flex-col gap-2">
                    <h2 className="text-center text-fg-title text-base sm:text-lg md:text-2xl lg:text-3xl bg-bg-title rounded-tl-lg rounded-tr-lg">{t('dodgeAndDefense')}</h2>
                    <div className="flex gap-2 h-full">
                        <div className="flex rounded-bl-2xl border border-stats-border overflow-hidden p-1 pt-0 bg-bg-tertiary">
                            <RoundedInput min={DODGE_MIN} max={DODGE_MAX} label={t('dodge')} value={character.dodge} onChange={(changedState) => {handleChangeProperty("dodge", changedState)}} />
                        </div>
                        <div className="flex rounded-br-2xl border border-stats-border overflow-hidden p-1 pt-0 bg-bg-tertiary">
                            <RoundedInput min={PROTECTION_CLASS_MIN} max={PROTECTION_CLASS_MAX} label={t('armorClass')} value={character.protectionClass} onChange={(changedState) => {handleChangeProperty("protectionClass", changedState)}} />
                        </div>
                    </div>
                </section>
                <section className="flex flex-col gap-2">
                    <h2 className="text-center text-fg-title text-base sm:text-lg md:text-2xl lg:text-3xl bg-bg-title rounded-tl-lg rounded-tr-lg">{t('health')}</h2>
                    <div className="flex rounded-bl-2xl rounded-br-2xl overflow-hidden border border-stats-border p-1 pt-0 bg-bg-tertiary">
                        <div className="flex -mt-2.5">
                            <RoundedInput min={CURRENT_HP_MIN} max={character.maxHp} label={t('currentHP')} value={character.currentHp} onChange={(changedState) => { handleChangeProperty("currentHp", changedState) }} />
                        </div>
                        <div className="w-0.75 bg-color-primary m-1" />
                        <div className="-mt-2.5">
                            <RoundedInput min={TEMPORARY_HP_MIN} max={TEMPORARY_HP_MAX} label={t('temporaryHP')} value={character.temporaryHp} reverseRoundedAngle onChange={(changedState) => { handleChangeProperty("temporaryHp", changedState) }} />
                            <div className="-mt-3.5">
                                <RoundedInput min={character.currentHp} max={MAX_HP_MAX} label={t('maximumHP')} value={character.maxHp} reverseRoundedAngle onChange={(changedState) => { handleChangeProperty("maxHp", changedState) }} />
                            </div>
                        </div>
                    </div>
                </section>
                <section className="flex gap-2">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-center text-fg-title text-base sm:text-lg md:text-2xl lg:text-3xl bg-bg-title rounded-tl-lg rounded-tr-lg">{t('speed')}</h2>
                        <div className="flex h-full rounded-bl-2xl rounded-br-2xl overflow-hidden border border-stats-border p-1 bg-bg-tertiary">
                            <RoundedInput min={SPEED_MIN} max={SPEED_MAX} value={character.speed} onChange={(changedState) => { handleChangeProperty("speed", changedState) }} />
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h2 className="text-center text-fg-title text-base sm:text-lg md:text-2xl lg:text-3xl bg-bg-title rounded-tl-lg rounded-tr-lg">{t('proficiencyBonus')}</h2>
                        <div className="flex h-full rounded-bl-2xl rounded-br-2xl overflow-hidden border border-stats-border p-1 bg-bg-tertiary">
                            <RoundedInput min={PROFICIENCY_BONUS_MIN} max={PROFICIENCY_BONUS_MAX} withPlus value={character.proficiencyBonus} onChange={(changedState) => { handleChangeProperty("proficiencyBonus", changedState) }} />
                        </div>
                    </div>
                </section>
            </div>
            {editingAbility && 
                <ModalAbilityScore 
                    ability={editingAbility}
                    onClose={() => setEditingAbility(null)} 
                    onConfirm={(newScore) => { 
                        handleChangeProperty(editingAbility.ability, newScore);
                        setEditingAbility(null);
                    }}>
                </ModalAbilityScore>
            }
            {isModalAvatarOpen &&
                <ModalAvatar 
                    title={t('imageEditing')}
                    src={character.avatar} 
                    onClose={() => setIsModalAvatarOpen(false)}
                    onConfirm={(newSrc) => {
                        handleChangeProperty("avatar", newSrc);
                        setIsModalAvatarOpen(false);
                    }}>
                </ModalAvatar>
            }
        </section>
    )
}

export default CharacterLayout;