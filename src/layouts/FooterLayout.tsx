import { useTranslation } from "react-i18next";
import SvgIcon from "../components/SvgIcon";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import ModalSettings from "../components/ModalSettings";

const FooterLayout = () => {
    const [isModalSettingOpen, setIsModalSettingOpen] = useState(false);
    const {t} = useTranslation();
    const navigate = useNavigate();

    return (
        <section className="bg-background-sec p-2">
            <div className="flex justify-between bg-roundedinput p-2">
                <button type="button" onClick={() => navigate("/")}
                        className="bg-background-sec text-icon text-3xl border border-icon pl-2 pr-2 cursor-pointer">
                    {t('mainPage')}
                </button>
                <div>
                    <button type="button" onClick={() => setIsModalSettingOpen(true)}
                        className="bg-background-sec flex border border-icon p-1">
                        <SvgIcon src={`./icons/setting.svg`} className={`w-10 h-10 bg-icon cursor-pointer`} />
                    </button>
                </div>
            </div>
            {isModalSettingOpen &&
                <ModalSettings onClose={() => setIsModalSettingOpen(false)} onConfirm={() => setIsModalSettingOpen(false)}/>
            }
        </section>
    )
}

export default FooterLayout;