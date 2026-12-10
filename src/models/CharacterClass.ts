export interface CharacterClass {
    id: number;
    name: string;
    hitDie: string;
    description: string;
    complexity: 'низкая' | 'средняя' | 'высокая';
    primaryAbility: string[];
    savingThrows: string[]
}