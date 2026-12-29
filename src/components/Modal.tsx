import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import SvgIcon from "./SvgIcon";

interface ModalProps{
    title: string;
    children: ReactNode;
    onConfirm: () => void;
    onClose: () => void;
}

function Modal({title, children, onConfirm, onClose}: ModalProps){
    const {t} = useTranslation();

    return(
        <div className="fixed inset-0 bg-black/90 z-10 flex flex-col gap-1 justify-center items-center" onClick={(e) => {if(e.target === e.currentTarget) onClose()}}>
            <div className="w-3/4 h-fit bg-background p-4 rounded-lg">
                <div className="flex justify-between items-center">
                    <h2 className="text-4xl mb-2">{title}</h2>
                    <button type="button" onClick={onClose} className="flex items-center">
                        <SvgIcon src={`./icons/x.svg`} className={`w-15 h-15 bg-icon cursor-pointer hover:bg-hover`} />
                    </button>
                </div>
                <div>{children}</div>
                <div className="flex justify-end">
                    <button type="button" className="text-3xl select-none cursor-pointer pl-3 pr-3 rounded-sm hover:bg-hover" 
                        onClick={onConfirm}>
                            {t('confirm')}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Modal