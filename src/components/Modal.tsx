import type { ReactNode } from "react";
import SvgIcon from "./SvgIcon";

interface ModalProps{
    title?: string;
    children: ReactNode;
    onConfirm: () => void;
    onClose: () => void;
}

function Modal({title, children, onConfirm, onClose}: ModalProps){
    return(
        <div className="fixed inset-0 bg-black/80 z-999 flex flex-col gap-1 justify-center items-center" onClick={(e) => {if(e.target === e.currentTarget) onClose()}}>
            <div className="w-200 h-fit bg-bg-primary p-4 rounded-lg">
                {title &&
                    <h2 className="text-4xl">{title}</h2>
                }
                <div>{children}</div>
                <div className="flex justify-end gap-5">
                    <button type="button" onClick={onConfirm} className="flex items-center">
                        <SvgIcon src={`./icons/check_mark.svg`} className={`w-15 h-20 bg-color-primary cursor-pointer hover:bg-hover`} />
                    </button>
                    <button type="button" onClick={onClose} className="flex items-center">
                        <SvgIcon src={`./icons/x.svg`} className={`w-10 h-10 bg-color-primary cursor-pointer hover:bg-hover`} />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Modal