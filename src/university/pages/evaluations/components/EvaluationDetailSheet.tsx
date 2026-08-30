import React from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { useEvaluationById } from "@/university/hooks/useEvaluationById";
import { CustomBadge } from "@/components/custom/CustomBagdge";

import {
  Edit3,
  Trash2,
  BookOpen,
  CalendarDays,
  Clock,
  CheckCircle2,
  XCircle,
  FileText,
  Award
} from "lucide-react";
import { useEnrollmentById } from "@/university/hooks/useEnrollmentById";

export const EvaluationDetailSheet: React.FC = () => {
  const {
    isDetailEvaluationOpen,
    selectedEvaluationId,
    closeDetailEvaluation,
    openEditEvaluation,
    openDeleteEvaluation,
  } = useUniversityStore();

  const { data: evaluation, isLoading } = useEvaluationById(
    selectedEvaluationId || undefined
  );

  const { data: enrollment, isLoading: isLoadingEnrollment } = useEnrollmentById(evaluation?.enrollmentId || undefined);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PASSED":
        return "bg-[var(--accent-mint)]";
      case "FAILED":
        return "bg-red-200";
      case "PENDING":
      default:
        return "bg-[var(--accent-tertiary)]";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "PASSED":
        return <CheckCircle2 size={16} className="text-black" />;
      case "FAILED":
        return <XCircle size={16} className="text-black" />;
      case "PENDING":
      default:
        return <Clock size={16} className="text-black" />;
    }
  };

  if (!isDetailEvaluationOpen || !selectedEvaluationId) return null;

  if (isLoading || isLoadingEnrollment) return null;


  return (
    <Sheet
      open={isDetailEvaluationOpen}
      onOpenChange={(open) => !open && closeDetailEvaluation()}
    >
      <SheetContent
        side="right"
        className="flex flex-col justify-between h-full p-0 overflow-hidden"
      >
        {isLoading ? (
          <div className="flex-1 flex items-center justify-center p-8">
            <span className="text-sm font-black uppercase text-gray-500">Cargando...</span>
          </div>
        ) : evaluation ? (
          <>
            <SheetHeader className="p-6 bg-[var(--accent-secondary)] border-b-4 border-black space-y-3 shrink-0">
              <div className="flex items-center justify-between gap-2">
                <CustomBadge
                  bgColor="ACCENT_PRIMARY"
                  label={evaluation.typeLabel || "EVALUACIÓN"}
                  className="text-[10px] flex gap-1 items-center px-2.5 py-1"
                  icon={<FileText size={13} />}
                />
              </div>

              <SheetTitle className="text-2xl md:text-3xl font-black uppercase text-black leading-none tracking-tight">
                {enrollment?.subjectName || "Materia Desconocida"}
              </SheetTitle>
            </SheetHeader>

            <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-[var(--color-bg)]">

              <div className="p-4 bg-white border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3 rounded-lg">
                <div className="flex items-center gap-2.5 text-sm font-black text-black uppercase">
                  <CalendarDays size={18} className="shrink-0 text-black" />
                  <span>{evaluation.formattedDate}</span>
                </div>

                <div className="flex items-center gap-2.5 text-xs font-bold text-gray-700">
                  <BookOpen size={16} className="shrink-0 text-black" />
                  <span>{evaluation.topics || "Sin temas especificados"}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className={`grid ${evaluation.grade !== null && evaluation.grade !== undefined ? 'grid-cols-3' : 'grid-cols-2'} gap-3`}>
                  <div className={`p-3 border-3 border-black ${getStatusColor(evaluation.status)} shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center text-center rounded-lg`}>
                    {getStatusIcon(evaluation.status)}
                    <span className="text-[10px] font-black uppercase text-black/70 mt-1">
                      Estado
                    </span>
                    <span className="text-base font-black text-black leading-tight">
                      {evaluation.statusLabel}
                    </span>
                  </div>

                  <div className="p-3 border-3 border-black bg-[var(--accent-fifteenth)] text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center text-center rounded-lg">
                    <Clock size={16} className="mb-1" />
                    <span className="text-[10px] font-black uppercase opacity-80">
                      Faltan
                    </span>
                    <span className="text-base font-black leading-tight">
                      {evaluation.daysUntil > 0 ? `${evaluation.daysUntil} días` : evaluation.daysUntil === 0 ? "¡Es hoy!" : "Finalizada"}
                    </span>
                  </div>

                  {evaluation.grade != null && evaluation.grade != undefined && (
                    <div className={`p-3 border-3 border-black ${evaluation.status === "PASSED" ? "bg-green-300" : "bg-red-300"} shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center text-center rounded-lg`}>
                      {evaluation.status === "PASSED" ? <Award size={16} className="text-black" /> : <XCircle size={16} className="text-black" />}
                      <span className="text-[10px] font-black uppercase text-black/70 mt-1">
                        Nota:
                      </span>
                      <span className="text-base font-black text-black leading-tight">
                        {evaluation.grade}
                      </span>
                    </div>

                  )
                  }
                </div>
              </div>

              {evaluation.reflection && (
                <div className="p-4 bg-amber-50 border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-2 rounded-lg">
                  <h4 className="text-xs font-black uppercase text-black flex items-center gap-2">
                    <Edit3 size={14} /> Reflexión / Notas
                  </h4>
                  <p className="text-sm font-bold text-gray-800 whitespace-pre-wrap">
                    {evaluation.reflection}
                  </p>
                </div>
              )}
            </div>

            <div className="p-4 border-t-4 border-black bg-white flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  closeDetailEvaluation();
                  openEditEvaluation(evaluation.id);
                }}
                className="flex-1 py-2.5 bg-amber-200 border-2 border-black font-black text-xs uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2 text-black rounded-lg"
              >
                <Edit3 className="w-4 h-4" />
                Editar
              </button>

              <button
                type="button"
                onClick={() => {
                  closeDetailEvaluation();
                  openDeleteEvaluation(evaluation.id);
                }}
                className="py-2.5 px-4 bg-[var(--accent-danger)] border-2 border-black font-black text-xs uppercase text-red-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer flex items-center justify-center gap-1.5 rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
                Eliminar
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center p-8">
            <span className="text-sm font-black uppercase text-red-500">Error al cargar</span>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};
