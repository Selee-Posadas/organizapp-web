import { Button } from "../ui/button";

interface Props {
    title: string;
    description: string;
    colorHeader: string;
    icon?: React.ReactNode;
    buttonAction?: () => void;
    colorButton?: string;
    sizeButton?: number;
}

export const CustomHeader = ({ title, description, colorHeader, icon, buttonAction, colorButton, sizeButton }: Props) => {
    return (
        <header className={`flex justify-between items-center border-b-8 border-black pb-8 transform -rotate-1 bg-(--${colorHeader}) p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-xl`}>
            <div>
                <h1 className="text-6xl font-black uppercase italic tracking-tighter leading-none">
                    {title}
                </h1>
                <p className="text-sm font-bold uppercase mt-2 italic opacity-80">
                    {description}
                </p>
            </div>
            {buttonAction && (
                <Button
                    className={`bg-(--${colorButton}) border-4 border-black rounded-none shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all h-${sizeButton} w-${sizeButton}`}
                    onClick={buttonAction}
                >
                    {icon}
                </Button>
            )}
        </header>
    )
};