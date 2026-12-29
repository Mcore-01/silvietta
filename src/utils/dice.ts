export const rollDie = (sides: number): number =>  Math.floor(Math.random() * sides) + 1;

export const rollDice = (count: number, sides: number): number[] =>  {
    const result = [];
    for(let i = 0; i < count; i++){
        result.push(rollDie(sides));
    }
    return result;
};

export const roll4d6DropLowest = (): number =>  {
    const resultRollDice = rollDice(4, 6);
    return resultRollDice.sort((a, b) => a - b)
                .slice(1)
                .reduce((amount, current) => amount + current, 0);
};