import { useTranslation } from "react-i18next";
import Modal from "../Modal";
import { useState } from "react";

interface ModalAvatarProps {
    title: string;
    src: string;
    onConfirm: (newSrc: string) => void;
    onClose: () => void;
}

const ModalAvatar = ({title, src, onConfirm, onClose}: ModalAvatarProps) => {
    const [newSrc, setNewSrc] = useState(src);
    const {t} = useTranslation()
    return (
        <Modal title={title} onClose={onClose} onConfirm={() => onConfirm(newSrc)}>
            <textarea 
                className="text-4xl w-full pb-3 pt-3"
                value={newSrc} 
                placeholder={t('insertLink')}
                onChange={(e) => setNewSrc(e.target.value)}/>
        </Modal>
    )
}

export default ModalAvatar