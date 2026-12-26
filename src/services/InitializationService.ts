const PREFIX = 'INI'
const SELECTEDCHARACTER = "SELECTPERSON"

export function setSelectedCharacter(id: string){
    localStorage.setItem(`${PREFIX}${SELECTEDCHARACTER}`, id)
}

export function getSelectedCharacter(): string | null {
    return localStorage.getItem(`${PREFIX}${SELECTEDCHARACTER}`)
}

export function deleteSelectedCharacter(): void {
    return localStorage.removeItem(`${PREFIX}${SELECTEDCHARACTER}`)
}