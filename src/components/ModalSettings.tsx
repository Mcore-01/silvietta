import { useTranslation } from "react-i18next";
import Modal from "./Modal";
import SvgIcon from "./SvgIcon";
import { useTheme } from "../providers/ThemeProvider";

interface ModalSettingsProps{
    onConfirm: () => void;
    onClose: () => void;
};

const ModalSettings = ({onConfirm, onClose}: ModalSettingsProps) => {
    const {isDarkTheme, setIsDarkTheme} = useTheme();
    const { t, i18n } = useTranslation('common');

    const toggleLanguage = () => {
        const nextLang = i18n.language === 'ru' ? 'en' : 'ru';
        i18n.changeLanguage(nextLang);
        localStorage.setItem('language', nextLang);
    };
    return (
        <Modal title={t('settings')} onClose={onClose} onConfirm={() => onConfirm()}>
            <div>
                <button onClick={toggleLanguage}>
                    <SvgIcon src={`./icons/assistant_photo.svg`} className={`w-20 h-10 bg-color-primary cursor-pointer`} />
                </button>
                <button className="text-5xl" onClick={() => setIsDarkTheme(!isDarkTheme)}>
                    {isDarkTheme ? <SvgIcon src={`./icons/sun.svg`} className={`w-20 h-10 bg-color-primary cursor-pointer`} /> :
                        <SvgIcon src={`./icons/moon.svg`} className={`w-20 h-10 bg-color-primary cursor-pointer`} />}
                </button>
            </div>
        </Modal>
    )
}

export default ModalSettings
