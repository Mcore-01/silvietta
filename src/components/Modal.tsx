import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

interface ModalProps{
    children: ReactNode;
    onConfirm: () => void;
    onClose: () => void;
}

function Modal({children, onConfirm, onClose}: ModalProps){
    const {t} = useTranslation()
    const handleConfirmClick = (e: React.MouseEvent) => {
        e.stopPropagation()
        onConfirm()
    }
    return(
        <div className="fixed inset-0 bg-black/90 z-10 flex flex-col gap-1 justify-center items-center" onClick={(e) => {if(e.target === e.currentTarget) onClose()}}>
            <div className="w-fit h-fit bg-white p-4 rounded-lg">
                <div>{children}</div>
                <div>
                    <button type="button" className="select-none cursor-pointer pl-3 pr-3 rounded-sm hover:bg-black hover:text-white" 
                        onClick={handleConfirmClick}>
                            {t('confirm')}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Modal