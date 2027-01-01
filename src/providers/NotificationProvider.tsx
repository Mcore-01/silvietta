import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import SvgIcon from "../components/SvgIcon";

interface Notification{
    title: string;
    description: string;
};

interface NotificationProviderType{
    notify: (notification: Notification) => void;
};

interface NotificationProviderProps{
    children: ReactNode;
}

const NotificationContext = createContext<NotificationProviderType | undefined>(undefined);

export function NotificationProvider({children}: NotificationProviderProps) {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const notify = useCallback((newNotification: Notification) =>{
        setNotifications(prev => [...prev, newNotification]);
    }, []);

    const handleDelete = (notification: Notification) => {
        setNotifications(prev => prev.filter(n => n !== notification));
    }

    return (
        <NotificationContext.Provider value={{notify}}>
            <div>
                {children}
                {notifications.length === 0 &&
                    <ul className="fixed bottom-0 right-0">
                        {notifications.map(notification => (
                            <li className="flex justify-between w-100 text-color-primary pr-2 mt-1 mr-1 bg-bg-secondary">
                                <div className="flex gap-2">
                                    <div className="w-2 border border-color-primary"></div>
                                    <div>
                                        <div className="text-3xl">{notification.title}</div>
                                        <div className="text-2xl">{notification.description}</div>
                                    </div>
                                </div>
                                <button type="button" onClick={() => handleDelete(notification)} className="flex items-center">
                                    <SvgIcon src={`./icons/x.svg`} className={`w-10 h-10 bg-color-primary cursor-pointer hover:bg-hover`} />
                                </button>
                            </li>
                        ))}
                    </ul>
                }
            </div>
        </NotificationContext.Provider>
    )
};

export function useNotify(): NotificationProviderType{
    const context = useContext(NotificationContext);
    if(context === undefined)
        throw new Error('Dont call useNotify outside of a <NotificationProvider>');

    return context;
};