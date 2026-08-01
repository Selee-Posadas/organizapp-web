import { useNavigate } from "react-router";

interface Props {
  title: string;
  content: string;
  onClick?: () => void;
}

export const ImportantWidget = ({ title, content, onClick }: Props) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={onClick || (() => navigate("/university/evaluations"))}
      className="bg-(--accent-primary) border-4 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transform -rotate-1 hover:rotate-0 transition-transform cursor-pointer text-black"
    >
      <div className="flex items-center justify-between mb-2 border-b-2 border-black pb-1">
        <div className="flex items-center gap-2">
          <span className="text-lg">📌</span>
          <h3 className="font-black uppercase text-sm italic">{title}</h3>
        </div>
        <span className="text-[9px] font-black uppercase bg-white border border-black px-1.5 py-0.5">Ver fechas</span>
      </div>
      <p className="text-xs font-bold leading-tight">{content}</p>
    </div>
  );
};