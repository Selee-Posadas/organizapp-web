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

export const CustomHeader = ({
  title,
  description,
  colorHeader = "accent-secondary",
  icon,
  buttonAction,
  colorButton,
  sizeButton,
}: Props) => {
  return (
    <header
      className={`border-b-8 border-black pb-8 bg-(--${colorHeader}) p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-xl flex flex-col gap-2`}
    >
      <h1 className="text-6xl font-black uppercase italic tracking-tighter leading-none">
        {title}
      </h1>

      {/* Contenedor del texto y el botón con justify-between e items-end */}
      <div className="flex items-end justify-between gap-4 w-full">
        <p className="text-s sm:text-xs font-semibold uppercase italic opacity-80 leading-tight">
          {description}
        </p>

        {buttonAction && (
          <Button
            type="button"
            className={`bg-(--${colorButton}) border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all shrink-0 flex items-center justify-center ${
              sizeButton ? `h-${sizeButton} w-${sizeButton}` : "w-10 h-10 p-2"
            }`}
            onClick={buttonAction}
          >
            {icon}
          </Button>
        )}
      </div>
    </header>
  );
};