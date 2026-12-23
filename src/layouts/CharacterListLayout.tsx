import AbilityScore from "../components/Character/AbilityScore";
import SplitBar from "../components/SplitBar";
import type { Character } from "../models/Character"

interface CharacterListLayoutProps {
    character: Character;
}
function CharacterListLayout({character}: CharacterListLayoutProps){
    const handleClickAbility = (ability: string, value: number, label: string) =>{
        console.log(`${ability}, ${value}, ${label}`)
    }
    return (
        <section className="flex flex-col gap-1 text-icon">
            <button className="text-center text-5xl bg-background-sec p-2">{character.name}</button>
            <div className="flex gap-2 bg-background-sec p-2">
                <div className="w-full grid grid-cols-3 gap-2">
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
        </section>
    )
}

export default CharacterListLayout