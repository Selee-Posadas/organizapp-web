import React from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { useEnrollments } from "@/university/hooks/useEnrollments";
import {
  Building2,
  Clock,
  Edit3,
  Trash2,
  GraduationCap,
  Award,
} from "lucide-react";
import { CustomBadge } from "@/components/custom/CustomBagdge";

const STATUS_CONFIG: Record<
  string,
  { label: string; badgeVariant: "ACCENT_SUCCESS" | "ACCENT_WARNING" | "ACCENT_INFO" | "ACCENT_DANGER" | "ACCENT_PRIMARY" }
> = {
  APPROVED: { label: "Aprobada", badgeVariant: "ACCENT_SUCCESS" },
  PROMOTED: { label: "Promocionada", badgeVariant: "ACCENT_SUCCESS" },
  STUDYING: { label: "Cursando", badgeVariant: "ACCENT_INFO" },
  ENROLLED: { label: "Inscripto", badgeVariant: "ACCENT_WARNING" },
  REGULAR: { label: "Regular", badgeVariant: "ACCENT_PRIMARY" },
  FAILED: { label: "Libre / Reprobada", badgeVariant: "ACCENT_DANGER" },
};

export const SubjectDetailSheet: React.FC = () => {
  const {
    isDetailEnrollmentOpen,
    selectedSubjectId,
    closeDetailEnrollment,
    openEditEnrollment,
    openDeleteEnrollment,
  } = useUniversityStore();

  const { data: enrollments = [] } = useEnrollments({ withDetails: true });

  const enrollment = enrollments.find((e) => e.id === selectedSubjectId);

  if (!isDetailEnrollmentOpen || !selectedSubjectId || !enrollment) return null;

  const statusInfo = STATUS_CONFIG[enrollment.status] ?? {
    label: enrollment.status,
    badgeVariant: "ACCENT_PRIMARY",
  };

  return (
    <Sheet open={isDetailEnrollmentOpen} onOpenChange={(open) => !open && closeDetailEnrollment()}>
      <SheetContent side="right" className="flex flex-col justify-between h-full p-0 overflow-hidden bg-[var(--color-bg)]">
        <SheetHeader className="p-6 bg-[var(--accent-primary)] border-b-4 border-black space-y-3 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <CustomBadge
              bgColor={statusInfo.badgeVariant}
              label={statusInfo.label}
              className="text-[10px] px-2.5 py-1"
            />
            {enrollment.careerName && (
              <span className="text-[10px] font-black uppercase bg-white px-2 py-0.5 border-2 border-black shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] truncate max-w-[180px]">
                {enrollment.careerName}
              </span>
            )}
          </div>

          <SheetTitle className="text-2xl md:text-3xl font-black uppercase text-black leading-none tracking-tight">
            {enrollment.subjectName ?? "Materia"}
          </SheetTitle>
        </SheetHeader>

         <div className="flex-1 overflow-y-auto p-5 space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 bg-white border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center gap-3">
              <div className="p-2 bg-amber-100 border-2 border-black shrink-0">
                <GraduationCap className="w-5 h-5 text-black" />
              </div>
              <div>
                <span className="text-[9px] font-black uppercase text-gray-500 block leading-none mb-1">
                  Nivel Cursada
                </span>
                <span className="text-sm font-black text-black">
                  {enrollment.academicYear}° Año
                </span>
              </div>
            </div>

            <div className="p-3.5 bg-white border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center gap-3">
              <div className="p-2 bg-sky-100 border-2 border-black shrink-0">
                <Clock className="w-5 h-5 text-black" />
              </div>
              <div>
                <span className="text-[9px] font-black uppercase text-gray-500 block leading-none mb-1">
                  Régimen
                </span>
                <span className="text-sm font-black text-black">
                  {"Anual"}
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-white border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3">
            <h4 className="text-xs font-black uppercase text-black border-b-2 border-black/10 pb-2 flex items-center gap-2">
              <Building2 className="w-4 h-4" /> Datos de Cursada
            </h4>

            <div className="space-y-2 text-xs font-bold text-black">
              <div className="flex justify-between items-center">
                <span className="text-gray-500 uppercase text-[10px]">Carrera:</span>
                <span>{enrollment.careerName || "No especificada"}</span>
              </div>

              {/* {subject?.credits ? (
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 uppercase text-[10px]">Créditos:</span>
                  <span className="bg-amber-100 px-2 py-0.5 border border-black font-black">
                    {subject.credits} pts
                  </span>
                </div>
              ) : null} */}
            </div>
          </div>

          <div className="p-4 bg-[var(--accent-mint)] border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase text-black flex items-center gap-1.5">
                <Award className="w-4 h-4" /> Calificación / Nota
              </span>
              <span className="text-lg font-black text-black">
                {enrollment.finalGrade ? `${enrollment.finalGrade} / 10` : "Sin nota"}
              </span>
            </div>
          </div>
        </div>


        <div className="p-4 border-t-4 border-black bg-white flex gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              closeDetailEnrollment();
              openEditEnrollment(enrollment.id);
            }}
            className="flex-1 py-2.5 bg-amber-200 border-2 border-black font-black text-xs uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-2 text-black"
          >
            <Edit3 className="w-4 h-4" />
            Editar Inscripción
          </button>

          <button
            type="button"
            onClick={() => {
              closeDetailEnrollment();
              openDeleteEnrollment(enrollment.id);
            }}
            className="py-2.5 px-4 bg-red-200 border-2 border-black font-black text-xs uppercase text-red-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Trash2 className="w-4 h-4" />
            Eliminar
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
};