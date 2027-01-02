import { useTranslation } from "react-i18next";
import SvgIcon from "../components/SvgIcon";
import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import ModalSettings from "../components/ModalSettings";
import ChamferedButton from "../components/ChamferedButton";
import DicePanel from "../components/Dice/DicePanel";

const FooterLayout = () => {
    const [isModalSettingOpen, setIsModalSettingOpen] = useState(false);
    const [isDicePanelOpen, setIsDicePanelOpen] = useState(false);
    const {t} = useTranslation();
    const navigate = useNavigate();
    const timeout = useRef<number | null>(null)

    useEffect(() => {
        return () => {
            if (timeout.current){
                clearTimeout(timeout.current);
            }
        }
    }, []);

    const handleMouseEnter = () =>{
        if (timeout.current){
            clearTimeout(timeout.current);
            timeout.current = null;
        }    
    };

    const handleMouseLeave = () =>{
        if(timeout.current)
            clearTimeout(timeout.current);

        timeout.current = setTimeout(() => {
            setIsDicePanelOpen(false);
            timeout.current = null;
        }, 500);
    };

    return (
        <section className="fixed bottom-0 w-210 bg-bg-secondary p-2 z-999">  
            <div hidden={!isDicePanelOpen} className="flex justify-end pb-2" onMouseEnter={handleMouseEnter} onMouseLeave={()=> setIsDicePanelOpen(false)}>
                <DicePanel />
            </div> 
            <div className="flex justify-between bg-bg-tertiary p-2">
                <ChamferedButton onClick={() => navigate("/")} cut="right">
                    <div className="w-50 text-color-primary">
                        {t('mainPage')}
                    </div>
                </ChamferedButton>
                <div className="flex">
                    <ChamferedButton onMouseEnter={() => setIsDicePanelOpen(true)} onMouseLeave={handleMouseLeave} cut="both">
                        <div className="w-40 text-color-primary">
                            {t('diceRolls')}
                        </div>
                    </ChamferedButton>
                    <ChamferedButton onClick={() => setIsModalSettingOpen(true)} cut="left">
                        <div className="w-20 flex justify-center items-center">
                            <SvgIcon src={`./icons/setting.svg`} className={`w-10 h-10 bg-color-primary cursor-pointer`} />
                        </div>
                    </ChamferedButton>
                </div>
            </div>
            {isModalSettingOpen &&
                <ModalSettings onClose={() => setIsModalSettingOpen(false)} onConfirm={() => setIsModalSettingOpen(false)}/>
            }           
        </section>
    )
}

export default FooterLayout;