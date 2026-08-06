import CustomSpinner from "@/components/custom/CustomSpinner";
import { Button } from "@/components/ui/button";
import { BookOpen, Clock, ArrowRight, Layers } from "lucide-react";
import { useNavigate } from "react-router";
import type { Subject } from "@/university/domain/entities/subject.entity";

interface CareerPlanCardProps {
  careerId: string;
  subjects: Subject[];
  isLoading?: boolean;
}

export const CareerPlanCard = ({
  careerId,
  subjects = [],
  isLoading,
}: CareerPlanCardProps) => {
  const navigate = useNavigate();

  const handleNavigateToPlan = (e: React.MouseEvent) => {
    e.stopPropagation(); 
    navigate(`/university/careers/${careerId}/plan`);
  };

  const MAX_PREVIEW = 4;
  const previewSubjects = subjects.slice(0, MAX_PREVIEW);
  const remainingCount = subjects.length - previewSubjects.length;

  return (
    <div className="flex flex-col gap-3 py-1">
      <div className="flex items-center gap-3.5 mb-1">
        <div className="p-3 bg-[var(--accent-seventh)] border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] rounded-xl shrink-0">
          <BookOpen size={20} className="text-black" />
        </div>
        <div className="flex flex-col min-w-0">
          <h3 className="text-xl font-black uppercase leading-tight text-black truncate">
            Plan de Estudio
          </h3>
          <p className="text-[11px] font-bold text-gray-600 leading-tight">
            Resumen de asignaturas y créditos del mapa curricular.
          </p>
        </div>
      </div>

     {isLoading ? (
        <div className="py-8 flex justify-center items-center bg-[var(--accent-tertiary)] border-3 border-black">
          <CustomSpinner />
        </div>
      ) : previewSubjects.length > 0 ? (
        <div className="border-3 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
          <div className="bg-[var(--accent-secondary)] px-3 py-1.5 border-b-3 border-black flex items-center justify-between">
            <span className="text-xs font-black uppercase text-black italic flex items-center gap-1.5">
              <Layers size={14} /> Vista Previa
            </span>
            <span className="text-[10px] font-black uppercase bg-white px-2 py-0.5 border border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
              {subjects.length} Materias Totales
            </span>
          </div>

          <div className="divide-y-2 divide-black">
            {previewSubjects.map((subject) => (
              <div
                key={subject.id}
                className="p-3 bg-white hover:bg-amber-50/50 transition-colors flex items-center justify-between gap-2"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-black uppercase text-xs text-black truncate" title={subject.name}>
                    {subject.name}
                  </p>
                  <div className="flex items-center gap-3 mt-0.5 text-[10px] font-bold text-gray-500">
                    <span className="flex items-center gap-1">
                      <Clock size={11} /> Nivel {subject.yearLevel}° Año
                    </span>
                    {subject.credits ? (
                      <span className="flex items-center gap-1">
                        <BookOpen size={11} /> {subject.credits} Créditos
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {remainingCount > 0 && (
            <div className="bg-gray-100 p-2.5 text-center border-t-2 border-black">
              <p className="text-[11px] font-black uppercase text-gray-700 italic">
                + {remainingCount} materias más en el plan completo
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="p-6 border-3 border-black bg-white text-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
          <p className="text-xs font-black uppercase text-gray-500 italic">
            Sin materias cargadas en esta carrera
          </p>
        </div>
      )}

       <Button
        type="button"
        onClick={handleNavigateToPlan}
        className="w-full mt-1 bg-[var(--accent-primary)] hover:bg-[var(--accent-primary)]/90 text-black font-black uppercase text-xs py-2.5 border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-2 rounded-none"
        title="Ver plan completo"
      >
        <span>Ver Plan de Estudio Completo</span>
        <ArrowRight size={15} strokeWidth={2.5} />
      </Button>
    </div>
  );
};