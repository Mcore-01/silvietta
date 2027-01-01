import OBR from "@owlbear-rodeo/sdk";
import { useEffect, useState } from "react";
import SplitBar from "../components/SplitBar";
import SvgIcon from "../components/SvgIcon";
import { useTranslation } from "react-i18next";
import type { NotificationDice } from "../models/NotificationDice";



const ServerNotificationLayout = () => {
    const [notificationDices, setNotificationDices] = useState<NotificationDice[]>([]);
    const { t } = useTranslation();
    useEffect(() => {
        if(import.meta.env.DEV){
            return;
        }

        const unsubcribe = OBR.broadcast.onMessage("silvietta-ext", (event) => {
            console.log(event);
            const data = event.data as NotificationDice;
            setNotificationDices(prev => [...prev, data]);
        });
    
        return unsubcribe;
    }, []);

    return (
        <div hidden={notificationDices.length === 0} className="fixed bottom-0 right-0 w-100 bg-bg-secondary text-color-primary">
            <div className="flex gap-3 border-b-2 border-color-primary pb-2">
                <button type="button" onClick={() => setNotificationDices([])} className="flex items-center">
                    <SvgIcon src={`./icons/x.svg`} className={`w-10 h-10 bg-color-primary cursor-pointer hover:bg-hover`} />
                </button>
                <SplitBar title={t('diceRolls')} />
            </div>
            <ul className="h-60 overflow-x-scroll scrollbar-thumb-amber-200 p-2">
                {notificationDices.map(notification => {
                    return (<li key={notification.rollResult} className="flex flex-col gap-2 pb-4">
                        <div className="flex flex-col justify-center items-center bg-bg-primary">
                            <div className="text-lg">{t(notification.title)}</div>
                            <div className="text-4xl">{notification.rollResult}</div>
                        </div>
                        <div className="bg-bg-primary p-1">{t('rollFormula', { formula: notification.rollFormula})}</div>
                    </li>);
                })}  
            </ul>  
        </div>
    );
};

export default ServerNotificationLayout;