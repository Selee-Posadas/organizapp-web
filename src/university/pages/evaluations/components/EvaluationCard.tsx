import { Card, CardContent } from "@/components/ui/card";
import type { AcademicEvaluation } from "@/university/domain/entities/academic-evaluation.entity";
import { Trash2 } from "lucide-react";

interface Props {
  evaluation: AcademicEvaluation;
  className?: string;
  onClick?: () => void;
  onDelete?: () => void;
}

export const EvaluationCard = ({
  evaluation,
  className = "",
  onClick,
  onDelete,
}: Props) => {
  return (
    <Card
      onClick={onClick}
      className={`overflow-hidden transition-all hover:-translate-y-1 cursor-pointer border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white relative flex flex-col justify-between ${className}`}
    >
      <CardContent className="p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="bg-[var(--accent-mint)] border-2 border-black text-[10px] font-black uppercase px-2.5 py-0.5 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            {evaluation.typeLabel}
          </span>

          {evaluation.careerName && (
            <span className="bg-[var(--accent-secondary)] border-2 border-black text-[10px] font-black uppercase px-2.5 py-0.5 text-black truncate max-w-[140px] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              {evaluation.careerName}
            </span>
          )}
        </div>

        <div className="flex items-start gap-4 pt-1">
          <div className="w-16 h-14 bg-[var(--accent-primary)] border-3 border-black font-black flex items-center justify-center text-black text-center text-xs p-1 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex-shrink-0">
            <span>{evaluation.formattedDate}</span>
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-lg md:text-xl font-black uppercase leading-tight text-black line-clamp-2">
              {evaluation.subjectName || "Materia sin especificar"}
            </h3>

            {evaluation.topics && (
              <p className="text-xs font-bold text-black/75 mt-1 bg-black/5 p-2 rounded border-2 border-black/20 line-clamp-2 italic">
                "{evaluation.topics}"
              </p>
            )}

            <div className="mt-2 flex items-center gap-2">
              <span className="inline-flex items-center text-[10px] font-black uppercase border-2 border-black px-2 py-0.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                {evaluation.status === "PASSED" ? (
                  <span className="text-green-600">Aprobado</span>
                ) : evaluation.status === "FAILED" ? (
                  <span className="text-red-600">Desaprobado</span>
                ) : (
                  <span className="text-amber-600">Pendiente</span>
                )}
              </span>

              {evaluation.grade !== null && evaluation.grade !== undefined && (
                <span className="inline-flex items-center text-[10px] font-black uppercase border-2 border-black px-2 py-0.5 bg-yellow-100 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  Nota: {evaluation.grade}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="pt-3 border-t-2 border-black/10 flex items-center gap-2">
          {evaluation.daysUntil === 0 ? (
            <div className="flex-1 bg-amber-100 text-amber-800 border-2 border-black font-black uppercase text-xs py-2 px-3 flex items-center justify-center">
              <span>Hoy</span>
            </div>
          ) : evaluation.daysUntil === 1 ? (
            <div className="flex-1 bg-amber-100 text-amber-800 border-2 border-black font-black uppercase text-xs py-2 px-3 flex items-center justify-center">
              <span>Mañana</span>
            </div>
          ) : evaluation.daysUntil > 0 ? (
            <div className="flex-1 bg-gray-200 text-gray-700 border-2 border-black font-black uppercase text-xs py-2 px-3 flex items-center justify-center">
              <span>Faltan {evaluation.daysUntil} días</span>
            </div>
          ) : (
            <div className="flex-1 bg-gray-100 text-gray-500 border-2 border-black font-black uppercase text-xs py-2 px-3 flex items-center justify-center">
              <span>Finalizada</span>
            </div>
          )}

          {onDelete && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              title="Eliminar evaluación"
              className="bg-red-500 hover:bg-red-600 border-2 border-black p-2 text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all flex-shrink-0 cursor-pointer"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};