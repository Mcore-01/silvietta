import type { Character } from "../models/Character";

const PREFIX = "cha";
const DELAYTIME = 300;

const sleep = (ms: number) => new Promise<void>(r => setTimeout(r, ms));

export async function createCharacter(): Promise<Character> {
    await sleep(DELAYTIME);
    const character: Character = {id: crypto.randomUUID(), name: '', avatar: '', proficiencyBonus: 2, dexterity: 0, strength: 0, intelligence: 0, wisdom: 0,  constitution: 0,
        charisma: 0, dodge: 1, protectionClass: 1, currentHp: 10, maxHp: 20, temporaryHp: 0, speed: 30, notes:''}

    localStorage.setItem(`${PREFIX}${character.id}`, JSON.stringify(character));
    return character;
}

export async function getCharacterById(id: string): Promise<Character | null> {
    await sleep(DELAYTIME);
    const characterAsString: string | null = localStorage.getItem(`${PREFIX}${id}`);

    if (characterAsString) {
        return JSON.parse(characterAsString) as Character;
    }
    return null;
}

export async function editCharacter(character: Character): Promise<void> {
    await sleep(DELAYTIME);
    localStorage.setItem(`${PREFIX}${character.id}`, JSON.stringify(character));
}

export async function getAllCharacter(): Promise<Character[]> {
    await sleep(DELAYTIME);
    const characters: Character[] = [];

    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key?.startsWith(PREFIX)) {
            const character = localStorage.getItem(key);
            if (character) {
                characters.push(JSON.parse(character) as Character);
            }
        }
    }
    return characters;
}

export async function deleteCharacter(id: string): Promise<void> {
    await sleep(DELAYTIME);
    localStorage.removeItem(`${PREFIX}${id}`);
}