import { useTranslation } from "react-i18next";
import Modal from "../Modal";
import { useState } from "react";

interface ModalAvatarProps {
    src: string;
    onConfirm: (newSrc: string) => void;
    onClose: () => void;
}

const ModalAvatar = ({src, onConfirm, onClose}: ModalAvatarProps) => {
    const [newSrc, setNewSrc] = useState(src);
    const {t} = useTranslation()
  return (
    <Modal onClose={onClose} onConfirm={() => onConfirm(newSrc)}>
        <input type="text" 
          value={newSrc} 
          placeholder={t('insertLink')}
          onChange={(e) => setNewSrc(e.target.value)}/>
    </Modal>
  )
}

export default ModalAvatar
