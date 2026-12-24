import type { Character } from "../models/Character";

const PREFIX = "cha";
const DELAYTIME = 300;
const MAX_ID = 29123124;

const sleep = (ms: number) => new Promise<void>(r => setTimeout(r, ms));
const generateNumber = (): number => Math.floor(Math.random() * MAX_ID);

function createUniqueCharacterId(): number {
    while (true) {
        const id = generateNumber();
        if (localStorage.getItem(`${PREFIX}${id}`) === null) {
            return id;
        }
    }
}

export async function createCharacter(character: Character): Promise<number> {
    await sleep(DELAYTIME);
    character.id = createUniqueCharacterId();
    localStorage.setItem(`${PREFIX}${character.id}`, JSON.stringify(character));
    return character.id;
}

export async function getCharacterById(id: number): Promise<Character | null> {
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

export async function deleteCharacter(id: number): Promise<void> {
    await sleep(DELAYTIME);
    localStorage.removeItem(`${PREFIX}${id}`);
}