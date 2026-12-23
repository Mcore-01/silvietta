import { useEffect, useState } from 'react'
import SvgIcon from '../components/SvgIcon'
import { useTranslation } from 'react-i18next';
function HeaderLayout(){
    const [isDarkTheme, setIsDarkTheme] = useState(() => localStorage.getItem('theme') === 'dark')
    const { t, i18n } = useTranslation('common');
    useEffect(() => {
        if (isDarkTheme) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            localStorage.setItem('language', 'en');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
            localStorage.setItem('language', 'ru');
        }
    }, [isDarkTheme]);

    const toggleLanguage = () => {
        const nextLang = i18n.language === 'ru' ? 'en' : 'ru';
        i18n.changeLanguage(nextLang);
        localStorage.setItem('language', nextLang);
    };

    return (
        <header className="flex justify-between">
            <section className="flex gap-10">
                <SvgIcon src={`./brand_mark.svg`} className={`w-20 bg-icon`} />
                <h1 className="text-5xl">{t('project')}</h1>
            </section>
            <section className="flex align-middle">
                <button onClick={toggleLanguage}>
                    <SvgIcon src={`./icons/assistant_photo.svg`} className={`w-20 h-10 bg-icon cursor-pointer`} />
                </button>
                <button className="text-5xl" onClick={() => setIsDarkTheme(!isDarkTheme)}>
                    {isDarkTheme ? <SvgIcon src={`./icons/sun.svg`} className={`w-20 h-10 bg-icon cursor-pointer`} /> :
                        <SvgIcon src={`./icons/moon.svg`} className={`w-20 h-10 bg-icon cursor-pointer`} />}
                </button>
            </section>
        </header>
    )
}

export default HeaderLayout