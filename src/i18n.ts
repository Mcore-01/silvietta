import i18next from "i18next";
import I18NextHttpBackend from "i18next-http-backend";
import { initReactI18next } from "react-i18next";

i18next
    .use(I18NextHttpBackend)
    .use(initReactI18next)
    .init({
        lng: localStorage.getItem('language') || 'ru',
        fallbackLng: 'ru',
        ns: ['common'],
        defaultNS: 'common',
        interpolation: {
        escapeValue: false,
        },
    })


export default i18next;