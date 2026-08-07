import { Card, CardContent } from "@/components/ui/card";
import type { AcademicEvaluation } from "@/university/domain/entities/academic-evaluation.entity";
import { Trash2, CalendarDays, BookOpen } from "lucide-react";

interface Props {
  evaluation: AcademicEvaluation;
  className?: string;
  onClick?: () => void;
  onDelete?: () => void;
}

export const EvaluationCard = ({ evaluation, className = "", onClick, onDelete }: Props) => {

  // Lógica visual para la cuenta regresiva
  const renderTimeBadge = () => {
    if (evaluation.daysUntil === 0) {
      return <div className="flex-1 bg-[var(--accent-fifteenth)] text-white font-black uppercase text-xs py-3 px-3 text-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] border-2 border-black">¡Es Hoy!</div>;
    }
    if (evaluation.daysUntil === 1) {
      return <div className="flex-1 bg-[var(--accent-seventh)] text-black font-black uppercase text-xs py-3 px-3 text-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] border-2 border-black">¡Mañana!</div>;
    }
    if (evaluation.daysUntil > 1) {
      return <div className="flex-1 bg-[var(--accent-thirteenth)] text-black font-black uppercase text-xs py-3 px-3 text-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] border-2 border-black">Faltan {evaluation.daysUntil} días</div>;
    }
    return <div className="flex-1 bg-[var(--accent-secondary)] text-black font-black uppercase text-xs py-3 px-3 text-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] border-2 border-black">Finalizada</div>;
  };

  return (
    <Card
      onClick={onClick}
      className={`overflow-hidden transition-all hover:-translate-y-1 cursor-pointer border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white flex flex-col justify-between h-full ${className}`}
    >
      <CardContent className="p-6 space-y-4 flex-1 flex flex-col">
        

        <div className="flex items-start justify-between gap-2">
          <div className="space-y-2 flex-1 pr-2">
            <span className="inline-block bg-[var(--accent-primary)] border-2 border-black text-[10px] font-black uppercase px-2 py-0.5 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              {evaluation.typeLabel}
            </span>
            <h3 className="text-xl font-black uppercase leading-tight text-black line-clamp-2">
              {evaluation.subjectName || "Materia desconocida"}
            </h3>
            <p className="text-[10px] font-bold uppercase text-gray-500 flex items-center gap-1">
               <BookOpen className="w-3 h-3" /> {evaluation.topics || "Sin temas especificados"}
            </p>
          </div>
          

          {evaluation.grade !== null && evaluation.grade !== undefined && (
            <div className={`border-3 border-black w-10 h-10 flex items-center justify-center font-black text-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] shrink-0 ${evaluation.status === 'PASSED' ? 'bg-[var(--accent-mint)]' : 'bg-[var(--accent-danger)] text-white'}`}>
              {evaluation.grade}
            </div>
          )}
        </div>

        <div className="border-t-4 border-dashed border-black/20 my-2" />


        <div className="flex flex-col gap-1 mt-auto">
           <span className="text-[11px] font-black uppercase text-black flex items-center gap-1.5">
             <CalendarDays className="w-3.5 h-3.5" />
             {evaluation.formattedDate}
           </span>
           <span className="text-[9px] font-bold text-gray-500 uppercase">
             Estado: {evaluation.statusLabel}
           </span>
        </div>
      </CardContent>


      <div className="flex items-center bg-gray-50 shrink-0 gap-4">
        {renderTimeBadge()}
        
        {onDelete && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            title="Eliminar evaluación"
            className="bg-accent-danger hover:bg-red-400 p-3 text-red-950 transition-colors shrink-0 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </Card>
  );
};