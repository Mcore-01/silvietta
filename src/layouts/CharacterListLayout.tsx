import type { Character } from "../models/Character"

interface CharacterListLayoutProps {
    character: Character;
}
function CharacterListLayout({character}: CharacterListLayoutProps){
    return (
        <section>
            <div className="text-center text-5xl text-icon">{character.name}</div>
        </section>
    )
}

export default CharacterListLayout