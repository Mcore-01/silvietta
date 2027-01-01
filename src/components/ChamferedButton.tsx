import type { ReactNode } from "react";

interface ChamferedButtonProps{
    children: ReactNode;
    cut: 'left' | 'right' | 'both';
    onClick?: () => void;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
};

const ChamferedButton = ({children, cut, onClick, onMouseEnter, onMouseLeave}: ChamferedButtonProps) => {
    function setOffset() {
        if(cut === 'right')
            return '-ml-3';
        if(cut === 'left')
            return '-mr-3';
        return '';
    }
    
    return (
        <button className="flex relative overflow-hidden bg-bg-secondary h-12" onClick={onClick} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>   
            {(cut === 'left' || cut === 'both') &&
                <div className="absolute -top-10 -left-2.5 h-30 w-4.25 bg-bg-tertiary -rotate-17 border-l border-r border-color-primary z-10" onClick={(e) => e.stopPropagation()}></div>
            }
            <div className="absolute border border-color-primary min-h-12 w-full flex justify-center items-center text-2xl z-0"></div> 
            <div className={`flex justify-center items-center text-2xl ${setOffset()}`}>{children}</div> 
            {(cut === 'right' || cut === 'both') &&
                <div className="absolute -top-10 -right-2.5 h-30 w-4.75 bg-bg-tertiary -rotate-17 border-l border-r border-color-primary z-10" onClick={(e) => e.stopPropagation()}></div>
            }
        </button>
    );
};

export default ChamferedButton;