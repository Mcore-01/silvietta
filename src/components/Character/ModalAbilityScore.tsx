import { useState } from "react";
import type { Ability } from "./Ability";
import Modal from "../Modal";
import SvgIcon from "../SvgIcon";

interface ModalAbilityScoreProps {
    ability: Ability;
    onConfirm: (newScore: number) => void;
    onClose: () => void;
}

function ModalAbilityScore ({ability, onConfirm, onClose}: ModalAbilityScoreProps) {
    const [score, setScore] = useState(ability.score)
    const MIN = 0
    const MAX = 30

    const handleClickDice = () =>{
        const diceResult = Math.floor(Math.random() * 20) + 1
        setScore(diceResult)
    }

    return (
        <Modal onClose={onClose} onConfirm={() => onConfirm(score)}>
            <div>{ability.label}</div>
            <input type="text" value={score}
                onChange={(e) => {
                    e.target.value = e.target.value.replace(/\D/g, '')
                    if(Number(e.target.value) < MIN)
                        e.target.value = "0"
                    if(Number(e.target.value) > MAX)
                        e.target.value = "30"
                    setScore(Number(e.target.value))
                }}/>
            
            <button onClick={handleClickDice}>
                <SvgIcon src={`./icons/dice.svg`} className={`w-20 h-10 bg-icon cursor-pointer`} />
            </button>
        </Modal>
    )
}

export default ModalAbilityScore