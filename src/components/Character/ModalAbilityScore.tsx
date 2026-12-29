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
        <Modal onClose={onClose} onConfirm={() => onConfirm(score)}>
            <div>{ability.label}</div>
            <input inputMode="numeric" type="text" value={score}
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
            
            <button type="button" onClick={handleClickDice}>
                <SvgIcon src={`./icons/dice.svg`} className={`w-20 h-10 bg-icon cursor-pointer`} />
            </button>
        </Modal>
    )
}

export default ModalAbilityScore