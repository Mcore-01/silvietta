import { useState } from "react";
import IconButton from "../IconButton";
import SvgIcon from "../SvgIcon";
import { rollDice } from "../../utils/dice";
import OBR from "@owlbear-rodeo/sdk";
import type { NotificationDice } from "../../models/NotificationDice";

interface Dice{
    count: number;
    sides: number;
};

const DicePanel = () => {
    const [bonus, setBonus] = useState(0);
    const [dices, setDices] = useState<Dice[]>([]);

    const handleClickDice = (sides: number) =>{
        setDices(prev => {
            const currentDice = prev.find(dice => dice.sides === sides);
            if(!currentDice){
                return [...prev, {count: 1, sides}];
            }

            return prev.map(dice => dice.sides === sides ? {...dice, count: dice.count + 1} : dice);    
        });
    };

    const calculateDiceRolls = () =>{
        const dicesOrdered = [...dices].sort((a, b) => a.sides-b.sides);
        console.log(dicesOrdered);
        const dicesRolls = dicesOrdered.map(dice => rollDice(dice.count, dice.sides).reduce((amount, current) => amount + current, 0));
        console.log(dicesRolls);
        console.log(dicesRolls.reduce((amount, current) => amount + current, 0) + bonus);
        const merged = dicesOrdered.map((dice, i) => 
            `${dice.count}:${dice.sides} (${dicesRolls[i]})`)
            .join(' ');
        const formulaRolls = `${merged} ${bonus !== 0 ? `+ ${bonus}`: ''}`;
        if(import.meta.env.DEV){
            return;
        }

        const notification: NotificationDice = {title: 'resultDice', rollResult: dicesRolls.reduce((amount, current) => amount + current, 0) + bonus, rollFormula: formulaRolls}
        OBR.broadcast.sendMessage("silvietta-ext", notification, { destination: "ALL" });
    };

    return (
        <div className="grid grid-cols-5 grid-rows-2 gap-x-1 gap-y-1 w-80">
            <IconButton src="./icons/dice/1d2.svg" onClick={() => handleClickDice(2)} />
            <IconButton src="./icons/dice/1d4.svg" onClick={() => handleClickDice(4)} />
            <IconButton src="./icons/dice/1d6.svg" onClick={() => handleClickDice(6)} />
            <IconButton src="./icons/dice/1d8.svg" onClick={() => handleClickDice(8)} />
            <IconButton src="./icons/dice/1d10.svg" onClick={() => handleClickDice(10)} />
            <div className="flex col-span-2"> 
                <button type="button" className="w-10 flex justify-center border border-color-primary p-1" onClick={() => setBonus(prev => prev - 1)}>
                    <SvgIcon src={`./icons/dice/arrow_left.svg`} className={`w-5 h-10 bg-color-primary cursor-pointer hover:bg-hover`} />
                </button>
                <div className="w-full h-full flex justify-center text-4xl text-color-primary border border-color-primary ml-2 mr-2">{bonus}</div>
                <button type="button" className="w-10 flex justify-center border border-color-primary p-1" onClick={() => setBonus(prev => prev + 1)}>
                    <SvgIcon src={`./icons/dice/arrow_right.svg`} className={`w-5 h-10 bg-color-primary cursor-pointer hover:bg-hover`} />
                </button>
            </div>
            <IconButton src="./icons/dice/1d12.svg" onClick={() => handleClickDice(12)} />
            <IconButton src="./icons/dice/1d20.svg" onClick={() => handleClickDice(20)} />
            <button type="button" className="flex justify-center items-center border border-color-primary" onClick={() => calculateDiceRolls()}>
                <SvgIcon src={`./icons/check_mark.svg`} className={`w-15 h-10 bg-color-primary cursor-pointer hover:bg-hover`} />
            </button>
        </div>
    );
};

export default DicePanel;