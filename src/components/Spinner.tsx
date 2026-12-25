import { useTranslation } from "react-i18next"

function Spinner (){
    const {t} = useTranslation()
    return (
        <div className="h-full flex justify-center items-center text-5xl">{t('loading')}...</div>
    )
}

export default Spinner