import AbilityScore from "../components/Character/AbilityScore";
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
            <div className="text-center text-5xl bg-background-sec p-2">{character.name}</div>
            <div className="bg-background-sec">
                <AbilityScore ability="Ловкость" score={character.agility} onClick={() => handleClickAbility('agility', character.agility, "Ловкость")}/>
                <AbilityScore ability="Сила" score={character.strength} onClick={() => handleClickAbility('strength', character.strength, "Сила")}/>
                <AbilityScore ability="Интеллект" score={character.intelligence} onClick={() => handleClickAbility('intelligence', character.intelligence, "Интеллект")}/>
                <AbilityScore ability="Мудрость" score={character.wisdom} onClick={() => handleClickAbility('wisdom', character.wisdom, "Мудрость")}/>
                <AbilityScore ability="Телосложение" score={character.physique} onClick={() => handleClickAbility('physique', character.physique, "Телосложение")}/>
                <AbilityScore ability="Харизма" score={character.charisma} onClick={() => handleClickAbility('charisma', character.charisma, "Харизма")}/>
            </div>
        </section>
    )
}

export default CharacterListLayout