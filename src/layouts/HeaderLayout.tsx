import SvgIcon from '../components/SvgIcon'
import { useTranslation } from 'react-i18next';
import { useTheme } from '../providers/ThemeProvider';
function HeaderLayout(){
    const {isDarkTheme, setIsDarkTheme} = useTheme();
    const { t, i18n } = useTranslation('common');

    const toggleLanguage = () => {
        const nextLang = i18n.language === 'ru' ? 'en' : 'ru';
        i18n.changeLanguage(nextLang);
        localStorage.setItem('language', nextLang);
    };

    return (
        <header className="flex justify-between bg-bg-secondary pt-2">
            <section className="flex gap-10 pl-3">
                <SvgIcon src={`./brand_mark.svg`} className={`w-20 bg-color-primary`} />
                <h1 className="text-5xl">{t('project')}</h1>
            </section>
            <section className="flex align-middle">
                <button onClick={toggleLanguage}>
                    <SvgIcon src={`./icons/assistant_photo.svg`} className={`w-20 h-10 bg-color-primary cursor-pointer`} />
                </button>
                <button className="text-5xl" onClick={() => setIsDarkTheme(!isDarkTheme)}>
                    {isDarkTheme ? <SvgIcon src={`./icons/sun.svg`} className={`w-20 h-10 bg-color-primary cursor-pointer`} /> :
                        <SvgIcon src={`./icons/moon.svg`} className={`w-20 h-10 bg-color-primary cursor-pointer`} />}
                </button>
            </section>
        </header>
    )
}

export default HeaderLayout