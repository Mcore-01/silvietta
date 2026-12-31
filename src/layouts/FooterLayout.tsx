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
        <section className="bg-bg-secondary p-2">
            <div className="flex justify-between bg-bg-tertiary p-2">
                <button type="button" onClick={() => navigate("/")}
                        className="bg-bg-secondary text-color-primary text-3xl border border-color-primary pl-2 pr-2 cursor-pointer">
                    {t('mainPage')}
                </button>
                <div>
                    <button type="button" onClick={() => setIsModalSettingOpen(true)}
                        className="bg-bg-secondary flex border border-color-primary p-1">
                        <SvgIcon src={`./icons/setting.svg`} className={`w-10 h-10 bg-color-primary cursor-pointer`} />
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