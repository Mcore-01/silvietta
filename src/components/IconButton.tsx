import SvgIcon from "./SvgIcon";

interface IconButtonProps{
    src: string;
    onClick?: () => void;
};

const IconButton = ({src, onClick}: IconButtonProps) => {
    return (
        <button type="button" className="flex justify-center items-center border border-color-primary" onClick={onClick}>
            <SvgIcon src={src} className={`w-10 h-10 bg-color-primary cursor-pointer hover:bg-hover`} />
        </button>
    );
};

export default IconButton;
