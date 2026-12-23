import { useState } from "react";
import AbilityScore from "../components/Character/AbilityScore";
import RoundedInput from "../components/RoundedInput";
import SplitBar from "../components/SplitBar";
import { CharacterData } from "../data/CharacterData";

function CharacterListLayout(){
    const [character, setCharacter] = useState(CharacterData[0])

    const handleChangeState = (state: string, value: number) =>{
        console.log(`${state}, ${value}`)
        setCharacter(prev => ( {...prev, [state]: value}))
    }
    const handleClickAbility = (ability: string, value: number, label: string) =>{
        console.log(`${ability}, ${value}, ${label}`)
    }
    return (
        <section className="flex flex-col gap-1 text-icon">
            <button className="text-center text-5xl bg-background-sec p-2">{character.name}</button>
            <div className="grid grid-cols-[6.5fr_3.5fr] gap-4 bg-background-sec p-2">
                <div className="w-full grid grid-cols-3 gap-x-5 gap-y-3">
                    <AbilityScore ability="Ловкость" score={character.agility} onClick={() => handleClickAbility('agility', character.agility, "Ловкость")}/>
                    <AbilityScore ability="Сила" score={character.strength} onClick={() => handleClickAbility('strength', character.strength, "Сила")}/>
                    <AbilityScore ability="Интеллект" score={character.intelligence} onClick={() => handleClickAbility('intelligence', character.intelligence, "Интеллект")}/>
                    <AbilityScore ability="Мудрость" score={character.wisdom} onClick={() => handleClickAbility('wisdom', character.wisdom, "Мудрость")}/>
                    <AbilityScore ability="Телосложение" score={character.physique} onClick={() => handleClickAbility('physique', character.physique, "Телосложение")}/>
                    <AbilityScore ability="Харизма" score={character.charisma} onClick={() => handleClickAbility('charisma', character.charisma, "Харизма")}/>
                </div>
                <button className="w-full h-full flex flex-col">
                    <img src={character.avatar} alt="Изображение персонажа" className="h-full border border-icon mb-2"/>
                    <SplitBar />
                </button>
            </div>
            <div className="grid grid-cols-3 grid-rows-1 gap-3 bg-background-sec p-2">
                <section className="flex flex-col gap-2">
                    <h2 className="text-center text-fg-title text-base sm:text-lg md:text-2xl lg:text-3xl bg-bg-title rounded-tl-lg rounded-tr-lg">Уворот и защита</h2>
                    <div className="flex gap-2 h-full">
                        <div className="flex h-full rounded-bl-2xl border border-stats-border overflow-hidden">
                            <RoundedInput label={"Уворот"} value={character.dodge} onChange={(changedState) => {handleChangeState("dodge", changedState)}} />
                        </div>
                        <div className="flex h-full rounded-br-2xl border border-stats-border overflow-hidden">
                            <RoundedInput label={"Класс защиты"} value={character.protectionClass} onChange={(changedState) => {handleChangeState("protectionClass", changedState)}} />
                        </div>
                    </div>
                </section>
                <section className="flex flex-col gap-2">
                    <h2 className="text-center text-fg-title text-base sm:text-lg md:text-2xl lg:text-3xl bg-bg-title rounded-tl-lg rounded-tr-lg">Здоровье</h2>
                    <div className="flex rounded-bl-2xl rounded-br-2xl overflow-hidden border border-stats-border">
                        <RoundedInput label={"Текущие"} value={character.currentHp} onChange={(changedState) => { handleChangeState("currentHp", changedState) }} />
                        <div className="w-0.5 bg-icon mt-1 mb-1" />
                        <div>
                            <RoundedInput label={"Временные"} value={character.temporaryHp} reverseRoundedAngle onChange={(changedState) => { handleChangeState("temporaryHp", changedState) }} />
                            <RoundedInput label={"Максимум"} value={character.maxHp} reverseRoundedAngle onChange={(changedState) => { handleChangeState("maxHp", changedState) }} />
                        </div>
                    </div>
                </section>
                <section className="flex gap-2 h-full">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-center text-fg-title text-base sm:text-lg md:text-2xl lg:text-3xl bg-bg-title rounded-tl-lg rounded-tr-lg">Скорость</h2>
                        <div className="flex h-full rounded-bl-2xl rounded-br-2xl overflow-hidden border border-stats-border">
                            <RoundedInput value={character.speed} onChange={(changedState) => { handleChangeState("speed", changedState) }} />
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h2 className="text-center text-fg-title text-base sm:text-lg md:text-2xl lg:text-3xl bg-bg-title rounded-tl-lg rounded-tr-lg">БМ</h2>
                        <div className="flex h-full rounded-bl-2xl rounded-br-2xl overflow-hidden border border-stats-border">
                            <RoundedInput value={character.proficiencyBonus} onChange={(changedState) => { handleChangeState("proficiencyBonus", changedState) }} />
                        </div>
                    </div>
                </section>
            </div>
        </section>
    )
}

export default CharacterListLayout