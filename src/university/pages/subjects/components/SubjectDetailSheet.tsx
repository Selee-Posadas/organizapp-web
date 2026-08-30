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
  Calendar,
  Edit3,
  Trash2,
  GraduationCap,
  Award,
  MapPin,
  FileText,
  CheckCircle,
  CalendarClock,
} from "lucide-react";
import { CustomBadge } from "@/components/custom/CustomBagdge";
import type { Schedule } from "@/university/domain/entities/schedule.entity";
import { useEvaluations } from "@/university/hooks/useEvaluations";
import type { AcademicEvaluation } from "@/university/domain/entities/academic-evaluation.entity";
import { useNavigate } from "react-router";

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
  DROPPED: { label: "Abandonada", badgeVariant: "ACCENT_DANGER" },
};

const DAY_NAMES: Record<number, string> = {
  1: "Lunes", 2: "Martes", 3: "Miércoles", 4: "Jueves", 5: "Viernes", 6: "Sábado", 7: "Domingo"
};

export const SubjectDetailSheet: React.FC = () => {
  const navigate = useNavigate();

  const {
    isDetailEnrollmentOpen,
    selectedSubjectId,
    closeDetailEnrollment,
    openEditEnrollment,
    openDeleteEnrollment,
  } = useUniversityStore();

  const { data: enrollments = [] } = useEnrollments({ withDetails: true });

  const { data: evaluations = [] } = useEvaluations({ enrollmentId: selectedSubjectId ?? undefined });

  const enrollment = enrollments.find((e) => e.id === selectedSubjectId);

  if (!isDetailEnrollmentOpen || !selectedSubjectId || !enrollment) return null;

  const statusInfo = STATUS_CONFIG[enrollment.status] ?? {
    label: enrollment.statusLabel || enrollment.status,
    badgeVariant: "ACCENT_PRIMARY",
  };

  const schedules = enrollment.schedules || [];
  const prerequisites = enrollment.prerequisites || [];

  const evaluation = evaluations.slice(0, 4);

  const handleNavigateToEvaluations = (e: React.MouseEvent) => {
    e.stopPropagation(); 
    navigate(`/university/evaluations/`);
  };

  const handleNavigateToPlan = (e: React.MouseEvent) => {
    e.stopPropagation(); 
    navigate(`/university/careers/${enrollment.careerId}/plan`);
  };


  return (
    <Sheet open={isDetailEnrollmentOpen} onOpenChange={(open) => !open && closeDetailEnrollment()}>
      <SheetContent side="right" className="flex flex-col justify-between h-full p-0 overflow-hidden bg-[var(--color-bg)] w-full sm:max-w-md border-l-4 border-black">

        <SheetHeader className="p-6 bg-[var(--accent-quarter)] border-b-4 border-black space-y-3 shrink-0">
          <div className="flex items-center gap-2">
            <CustomBadge
              bgColor={statusInfo.badgeVariant}
              label={statusInfo.label}
              className="text-[10px] px-2 py-1 flex gap-2 items-center"
            />
            {enrollment.careerName && (
              <CustomBadge
                bgColor="ACCENT_SIXTH"
                label={enrollment.careerName}
                className="text-[10px] px-2 py-1 flex gap-2 items-center"
                icon={<GraduationCap className="w-4 h-4" />}
              />
            )}
          </div>

          <SheetTitle className="text-2xl md:text-3xl font-black uppercase text-black leading-none tracking-tight">
            {enrollment.subjectName ?? "Materia sin nombre"}
          </SheetTitle>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto p-5 space-y-5">

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 bg-white border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center gap-3 rounded-xl">
              <div className="p-2 bg-amber-100 border-2 border-black shrink-0">
                <GraduationCap className="w-5 h-5 text-black" />
              </div>
              <div>
                <span className="text-[9px] font-black uppercase text-gray-500 block leading-none mb-1">
                  Nivel Materia
                </span>
                <span className="text-sm font-black text-black">
                  {enrollment.subjectLevel ?? 1}° Año
                </span>
              </div>
            </div>

            <div className="p-3.5 bg-white border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center gap-3 rounded-xl">
              <div className="p-2 bg-sky-100 border-2 border-black shrink-0">
                <Calendar className="w-5 h-5 text-black" />
              </div>
              <div>
                <span className="text-[9px] font-black uppercase text-gray-500 block leading-none mb-1">
                  Ciclo Lectivo
                </span>
                <span className="text-sm font-black text-black">
                  {enrollment.academicYear}
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-[var(--accent-mint)] border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between rounded-xl">
            <span className="text-xs font-black uppercase text-black flex items-center gap-1.5">
              <Award className="w-5 h-5" /> Calificación Final
            </span>
            <span className="text-xl font-black text-black bg-white px-3 py-1 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              {enrollment.finalGrade !== null && enrollment.finalGrade !== undefined
                ? `${enrollment.finalGrade} / 10`
                : "Sin nota"}
            </span>
          </div>

          <div className="p-4 bg-white border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3">
            <div className="flex items-center justify-between border-b-2 border-black/10 pb-2">
              <h4 className="text-xs font-black uppercase text-black flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-black" /> Condiciones de Aprobación
              </h4>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-2.5 bg-yellow-100 border-2 border-black flex flex-col items-center justify-center text-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="text-[9px] font-black uppercase text-yellow-900 mb-0.5">Para Regularizar</span>
                <span className="text-xl font-black text-black">
                  {enrollment.regularMinGrade ? `>= ${enrollment.regularMinGrade}` : "-"}
                </span>
              </div>
              
              <div className="p-2.5 bg-emerald-100 border-2 border-black flex flex-col items-center justify-center text-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="text-[9px] font-black uppercase text-emerald-900 mb-0.5">Para Promocionar</span>
                <span className="text-xl font-black text-black">
                  {enrollment.promotionMinGrade ? `>= ${enrollment.promotionMinGrade}` : "-"}
                </span>
              </div>
            </div>

            {(enrollment.passingConditions && enrollment.passingConditions.trim() !== "") && (
              <div className="mt-2 p-2.5 bg-gray-50 border-2 border-black text-xs font-bold text-gray-700">
                <span className="block text-[9px] uppercase font-black text-black mb-1">Requisitos extra:</span>
                <p className="leading-tight text-[11px]">{enrollment.passingConditions}</p>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3">
            <div className="flex items-center justify-between border-b-2 border-black/10 pb-2">
              <h4 className="text-xs font-black uppercase text-black flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-black" /> Horarios de Cursada
              </h4>
              <span className="text-[10px] font-black uppercase bg-amber-100 px-2 py-0.5 border border-black">
                {schedules.length} Bloque(s)
              </span>
            </div>

            {schedules.length > 0 ? (
              <div className="space-y-2">
                {schedules.map((sch: Schedule) => (
                  <div key={sch.id} className="p-2.5 bg-gray-50 border-2 border-black flex items-center justify-between text-xs font-bold text-black">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-black uppercase text-black">
                          {DAY_NAMES[sch.dayOfWeek] || "Día"}
                        </span>
                        <span className={`text-[9px] uppercase px-1.5 py-0.5 border border-black font-black ${sch.type === 'THEORY' ? 'bg-sky-200 text-sky-950' : 'bg-emerald-200 text-emerald-950'}`}>
                          {sch.type === 'THEORY' ? 'Teoría' : 'Práctica'}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-600 font-semibold">
                        {sch.startTime} - {sch.endTime}
                      </p>
                    </div>

                    {sch.location && (
                      <span className="flex items-center gap-1 text-[10px] font-black bg-white px-2 py-1 border border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                        <MapPin className="w-3 h-3 text-red-600" />
                        {sch.location}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-3 bg-gray-50 border-2 border-dashed border-black/20 text-center">
                <p className="text-xs font-bold text-gray-500 italic">No hay horarios cargados aún.</p>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3">
            <div className="flex items-center justify-between border-b-2 border-black/10 pb-2">
              <h4 className="text-xs font-black uppercase text-black flex items-center gap-1.5">
                <Award className="w-4 h-4 text-black" /> Evaluaciones
              </h4>
              <span className="text-[10px] font-black uppercase bg-amber-100 px-2 py-0.5 border border-black">
                {evaluations.length} Bloque(s)
              </span>
            </div>

            {evaluation.length > 0 ? (
              <div className="space-y-2 max-h-[150px] overflow-y-auto">
                {evaluation.map((ev: AcademicEvaluation) => (
                  <div key={ev.id} className="p-2.5 bg-gray-50 border-2 border-black flex items-center justify-between text-xs font-bold text-black">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-black uppercase text-black truncate ">
                          {ev.topics || "Evaluacion"}
                        </span>
                        <span className={`text-[9px] uppercase px-1.5 py-0.5 border border-black font-black ${ev.typeLabel === 'PARCIAL' ? 'bg-sky-200 text-sky-950' : 'bg-emerald-200 text-emerald-950'}`}>
                          {ev.typeLabel}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-600 font-semibold flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {ev.formattedDate}
                      </p>
                    </div>

                    {ev.daysUntil >= 0 ? (
                      <span className="flex items-center gap-1 text-[10px] font-black bg-white px-2 py-1 border border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                        <CalendarClock className="w-3 h-3 text-red-600" />
                        {ev.daysUntil}
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[10px] font-black bg-white px-2 py-1 border border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                        <Award className="w-3 h-3 text-green-600" />
                        {ev.statusLabel}
                      </span>
                    )
                    }
                  </div>
                ))}
                <button
                  onClick={handleNavigateToEvaluations}
                  className="w-full mt-2 text-xs font-bold text-black bg-[var(--accent-tertiary)] px-2 py-1 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rounded-md hover:bg-[var(--accent-fifth)] transition-colors duration-200 cursor-pointer">
                  Ver Fechas de Evaluaciones
                </button>
              </div>
            ) : (
              <div className="p-3 bg-gray-50 border-2 border-dashed border-black/20 text-center">
                <p className="text-xs font-bold text-gray-500 italic">No hay evaluaciones.</p>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3">
            <div className="flex items-center justify-between border-b-2 border-black/10 pb-2">
              <h4 className="text-xs font-black uppercase text-black flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-black" /> Correlativas Requeridas
              </h4>
              <span className="text-[10px] font-black uppercase bg-sky-100 px-2 py-0.5 border border-black">
                {prerequisites.length}
              </span>
            </div>

            {prerequisites.length > 0 ? (
              <div className="space-y-1.5 max-h-[175px] overflow-y-auto">
                {prerequisites.map((pre) => (
                  <div key={pre.id} className="p-2 bg-gray-50 border-2 border-black flex items-center justify-between text-xs font-black">
                    <span className="truncate max-w-[200px] text-black">{pre.name}</span>
                    <span className="flex items-center gap-1 text-[9px] uppercase px-1.5 py-0.5 border border-black bg-emerald-100 text-emerald-950 font-black">
                      <CheckCircle className="w-3 h-3 text-emerald-700" /> Req.
                    </span>
                  </div>
                ))}

                <button
                  onClick={handleNavigateToPlan}
                  className="w-full mt-2 text-xs font-bold text-black bg-[var(--accent-tertiary)] px-2 py-1 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rounded-md hover:bg-[var(--accent-fifth)] transition-colors duration-200 cursor-pointer">
                  Ver más
                </button>
              </div>
            ) : (
              <div className="p-3 bg-gray-50 border-2 border-dashed border-black/20 text-center">
                <p className="text-xs font-bold text-gray-500 italic">No requiere correlativas.</p>
              </div>
            )}
          </div>

        </div>

        <div className="p-4 border-t-4 border-black bg-white flex gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              closeDetailEnrollment();
              openEditEnrollment(enrollment.id);
            }}
            className="flex-1 py-2.5 bg-[var(--accent-fifth)] hover:bg-[var(--accent-quarter)] border-2 border-black font-black text-xs uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-2 text-black"
          >
            <Edit3 className="w-4 h-4" />
            Editar
          </button>

          <button
            type="button"
            onClick={() => {
              closeDetailEnrollment();
              openDeleteEnrollment(enrollment.id);
            }}
            className="py-2.5 px-4 bg-red-300 hover:bg-red-400 border-2 border-black font-black text-xs uppercase text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
};