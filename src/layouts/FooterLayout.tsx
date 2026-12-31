import { useTranslation } from "react-i18next";
import SvgIcon from "../components/SvgIcon";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import ModalSettings from "../components/ModalSettings";
import ChamferedButton from "../components/ChamferedButton";

const FooterLayout = () => {
    const [isModalSettingOpen, setIsModalSettingOpen] = useState(false);
    const {t} = useTranslation();
    const navigate = useNavigate();

    return (
        <section className="bg-bg-secondary p-2">
            <div className="flex justify-between bg-bg-tertiary p-2">
                <ChamferedButton onClick={() => navigate("/")} cut="right">
                    <div className="w-50 text-color-primary">
                        {t('mainPage')}
                    </div>
                </ChamferedButton>
                <div className="flex">
                    <ChamferedButton onClick={() => console.log("dice rolls clicked")} cut="right">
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