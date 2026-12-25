import { useTranslation } from "react-i18next"

function NotFound (){
    const {t} = useTranslation()
    return (
        <div className="h-full flex justify-center items-center text-5xl">{t('notFound')}...</div>
    )
}

export default NotFound