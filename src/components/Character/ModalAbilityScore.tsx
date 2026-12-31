import { useState } from "react";
import type { Ability } from "./Ability";
import Modal from "../Modal";
import SvgIcon from "../SvgIcon";
import { ABILITY_MAX, ABILITY_MIN } from "../../constants/StatLimits";
import { roll4d6DropLowest } from "../../utils/dice";

interface ModalAbilityScoreProps {
    ability: Ability;
    onConfirm: (newScore: number) => void;
    onClose: () => void;
}

function ModalAbilityScore ({ability, onConfirm, onClose}: ModalAbilityScoreProps) {
    const [score, setScore] = useState(ability.score);

    const handleClickDice = () =>{
        setScore(roll4d6DropLowest());
    }

    return (
        <Modal title={ability.label} onClose={onClose} onConfirm={() => onConfirm(score)}>
            <div className="w-full flex justify-between gap-3 pb-3 pt-3">
                <input inputMode="numeric" type="text" value={score} className="text-4xl w-full"
                    onChange={(e) => {
                        const currentText = e.target.value.replace(/\D/g, '');
                        if(Number(currentText) < ABILITY_MIN){
                            setScore(ABILITY_MIN);
                            return;
                        }
                        if(Number(currentText) > ABILITY_MAX){
                            setScore(ABILITY_MAX);
                            return;
                        }
                        setScore(Number(currentText));
                    }}/>
                
                <button type="button" onClick={handleClickDice} className="flex items-center ">
                    <SvgIcon src={`./icons/dice.svg`} className={`w-15 h-15 bg-color-primary cursor-pointer hover:bg-hover`} />
                </button>
            </div>
        </Modal>
    )
}

export default ModalAbilityScore