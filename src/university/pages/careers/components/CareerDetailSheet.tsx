import React, { useMemo } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCareers } from "@/university/hooks/useCareers";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { CareerPlanCard } from "./CareerPlanCard";
import type { Career } from "@/university/domain/entities/career.entity";

import {
  GraduationCap,
  Building2,
  Edit3,
  Trash2,
  MessageCircle,
  BookOpen,
  CheckCircle2,
  Clock,
  BookUser,
} from "lucide-react";
import { useSubjectsByCareer } from "@/university/hooks/useSubjects";
import { CustomBadge } from "@/components/custom/CustomBagdge";
import { useEnrollments } from "@/university/hooks/useEnrollments";

export const CareerDetailSheet: React.FC = () => {
  const {
    isDetailCareerOpen,
    selectedCareerId,
    closeDetailCareer,
    openEditCareer,
    openDeleteCareer,
  } = useUniversityStore();

  const { data: careers = [] } = useCareers();
  
  const career = careers ? careers.find((c: Career) => c.id === selectedCareerId) : null;
  
  const { data: subjects = [], isLoading: isLoadingSubjects } = useSubjectsByCareer(
      selectedCareerId || ""
    );

  const {data: enrolled = [] } = useEnrollments(selectedCareerId ? { careerId: selectedCareerId } : undefined);

  const metrics = useMemo(() => {
    const total = subjects.length;

    const approved = enrolled.filter(
      (e) => e.status === "APPROVED" || e.status === "PROMOTED"
    ).length;
    const studying = enrolled.filter(
      (e) => e.status === "STUDYING" || e.status === "ENROLLED"
    ).length;

    const percentage = total > 0 ? Math.round((approved / total) * 100) : 0;

    return { total, approved, studying, percentage };
  }, [subjects, enrolled]);

  if (!isDetailCareerOpen || !selectedCareerId) return null;

  return (
    <Sheet open={isDetailCareerOpen} onOpenChange={(open) => !open && closeDetailCareer()}>
      <SheetContent side="right" className="flex flex-col justify-between h-full p-0 overflow-hidden">
        {career ? (
          <>
            <SheetHeader className="p-6 bg-[var(--accent-secondary)] border-b-4 border-black space-y-3 shrink-0">
              <div className="flex items-center justify-between gap-2">
                <CustomBadge
                  bgColor="ACCENT_PRIMARY"
                  label={career.type || "CARRERA"}
                  className="text-[10px] flex gap-1 items-center px-2.5 py-1"
                  icon={<GraduationCap size={13} />}
                />
              </div>

              <SheetTitle className="text-2xl md:text-3xl font-black uppercase text-black leading-none tracking-tight">
                {career.name}
              </SheetTitle>
            </SheetHeader>

 
            <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-[var(--color-bg)]">
              

              <div className="p-4 bg-white border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3 rounded-lg">
                <div className="flex items-center gap-2.5 text-xs font-black text-black uppercase">
                  <Building2 size={16} className="shrink-0 text-black" />
                  <span>{career.institution || "INSTITUCIÓN NO ESPECIFICADA"}</span>
                </div>

                {career.facultyContactInfo && (
                  <div className="flex items-center gap-2.5 text-xs font-bold text-gray-700">
                    <BookUser size={15} className="shrink-0 text-black" />
                    <span>{career.facultyContactInfo}</span>
                  </div>
                )}

                {career.whatsappGroup && (
                  <a
                    href={career.whatsappGroup}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-[var(--accent-secondary)] border-2 border-black font-black text-xs uppercase text-emerald-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
                  >
                    <MessageCircle size={15} />
                    Grupo de WhatsApp
                  </a>
                )}
              </div>

              <div className="space-y-2">
                <div className="grid grid-cols-3 gap-2.5">
                  
                  <div className="p-3 border-3 border-black bg-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center text-center rounded-lg">
                    <BookOpen size={16} className="mb-1 text-black" />
                    <span className="text-[9px] font-black uppercase text-gray-500">
                      Total
                    </span>
                    <span className="text-lg font-black text-black leading-tight">
                      {metrics.total}
                    </span>
                  </div>

                  
                  <div className="p-3 border-3 border-black bg-[var(--accent-mint)] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center text-center rounded-lg">
                    <CheckCircle2 size={16} className="mb-1 text-black" />
                    <span className="text-[9px] font-black uppercase text-black/70">
                      Aprobadas
                    </span>
                    <span className="text-lg font-black text-black leading-tight">
                      {metrics.approved}
                    </span>
                  </div>

                 
                  <div className="p-3 border-3 border-black bg-[var(--accent-tertiary)] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center text-center rounded-lg">
                    <Clock size={16} className="mb-1 text-black" />
                    <span className="text-[9px] font-black uppercase text-amber-900">
                      Cursando
                    </span>
                    <span className="text-lg font-black text-black leading-tight">
                      {metrics.studying}
                    </span>
                  </div>
                </div>

                
                <div className="p-3 bg-white border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] space-y-1.5 rounded-lg">
                  <div className="flex justify-between items-center text-xs font-black uppercase text-black">
                    <span>Avance del Plan</span>
                    <span>{metrics.percentage}%</span>
                  </div>
                  <div className="w-full h-3 bg-gray-200 border-2 border-black overflow-hidden">
                    <div
                      className="h-full bg-[var(--accent-mint)] border-r-2 border-black transition-all duration-500"
                      style={{ width: `${metrics.percentage}%` }}
                    />
                  </div>
                </div>
              </div>

              
              <div className="p-4 border-3 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3 rounded-lg">
                <CareerPlanCard
                  careerId={career.id}
                  subjects={subjects}
                  isLoading={isLoadingSubjects}
                />
              </div>

            </div>

            <div className="p-4 border-t-4 border-black bg-white flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  closeDetailCareer();
                  openEditCareer(career.id);
                }}
                className="flex-1 py-2.5 bg-amber-200 border-2 border-black font-black text-xs uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2 text-black rounded-lg"
              >
                <Edit3 className="w-4 h-4" />
                Editar Carrera
              </button>

              <button
                type="button"
                onClick={() => {
                  closeDetailCareer();
                  openDeleteCareer(career.id);
                }}
                className="py-2.5 px-4 bg-[var(--accent-danger)] border-2 border-black font-black text-xs uppercase text-red-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer flex items-center justify-center gap-1.5 rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
                Eliminar
              </button>
            </div>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  );
};