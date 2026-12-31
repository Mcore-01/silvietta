import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import Modal from "../components/Modal";

interface ConfirmProviderType{
    confirm: (title: string) => Promise<boolean>;
};

interface ConfirmRequest{
    title: string;
    resolve: (ok: boolean) => void;
};

interface ConfirmProviderProps{
    children: ReactNode;
};

const ConfirmContext = createContext<ConfirmProviderType | undefined>(undefined);

export function ConfirmProvider ({children}: ConfirmProviderProps) {
    const [request, setRequest] = useState<ConfirmRequest | null>(null);
    const confirm = useCallback((title:string)=> {
        return new Promise<boolean>((resolve)=> {
            setRequest({ title, resolve });
        });
    }, []);

    const handleOnClose = () => {
        if(!request)
            return;

        request.resolve(false);
        setRequest(null);
    };

    const handleOnConfirm = () => {
        if(!request)
            return;

        request.resolve(true);
        setRequest(null);
    };

    return (
        <ConfirmContext.Provider value={{confirm}}>
            {children}
            {request &&
                <Modal onClose={handleOnClose} onConfirm={handleOnConfirm}>
                    <div className="text-color-primary text-5xl">{request.title}</div>
                </Modal>
            }
        </ConfirmContext.Provider>
    )
}

export function useConfirm(): ConfirmProviderType{
    const context = useContext(ConfirmContext);
    if(context === undefined)
        throw new Error('Dont call useConfirm outside of a <ConfirmProvider>');

    return context;
}
