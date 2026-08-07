import { cn } from "@/lib/utils";
import { Enrollment } from "../../domain/entities/enrollment.entity";
import { Calendar, Award, FileText } from "lucide-react";

interface Props {
  enrollment: Enrollment;
  className?: string;
  onClick?: () => void;
}

export const SubjectCard = ({ enrollment, className, onClick }: Props) => {
  const statusConfig: Record<string, { bg: string; text: string; ribbon: string; ribbonBg: string }> = {
    APPROVED: { bg: "bg-white", text: "text-black", ribbon: "bg-[var(--accent-success)]", ribbonBg: "bg-emerald-100" },
    PROMOTED: { bg: "bg-white", text: "text-black", ribbon: "bg-[var(--accent-success)]", ribbonBg: "bg-emerald-100" },
    STUDYING: { bg: "bg-white", text: "text-black", ribbon: "bg-[var(--accent-info)]", ribbonBg: "bg-sky-100" },
    ENROLLED: { bg: "bg-amber-50", text: "text-black", ribbon: "bg-[var(--accent-warning)]", ribbonBg: "bg-amber-100" },
    FAILED:   { bg: "bg-white", text: "text-black/80", ribbon: "bg-[var(--accent-danger)] text-white", ribbonBg: "bg-red-50" },
  };

  const config = statusConfig[enrollment.status] || { bg: "bg-white", text: "text-black", ribbon: "bg-gray-200 text-black", ribbonBg: "bg-gray-100" };

  return (
    <div
      onClick={onClick}
      className={cn(
        "border-4 border-black p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer flex flex-col justify-between min-h-[160px] rounded-2xl",
        config.bg,
        config.text,
        className
      )}
    >
      <div
        className={cn(
          "absolute top-0 right-0 px-4 py-1.5 border-l-4 border-b-4 border-black text-[10px] font-black uppercase flex items-center gap-1.5",
          config.ribbon
        )}
      >
        <span>{enrollment.statusLabel || enrollment.status}</span>
      </div>

      {/* HEADER DE LA TARJETA */}
      <div className="pt-6 space-y-1 mb-4">
        {/* Badge del Año Calendario */}
        {enrollment.academicYear && (
          <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase px-2 py-0.5 border-2 border-black bg-white shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] mb-3">
            <Calendar className="w-3 h-3" />
            Ciclo {enrollment.academicYear}
          </span>
        )}
        
        <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight leading-none text-black pr-2">
          {enrollment.subjectName}
        </h3>
        
        {enrollment.careerName && (
          <p className="text-xs font-bold uppercase opacity-60 italic truncate">
            {enrollment.careerName}
          </p>
        )}
      </div>

      {/* DIVISOR */}
      <div className="border-t-4 border-black border-dashed my-3" />

      {/* FOOTER DE LA TARJETA */}
      <div className="flex justify-between items-end text-[11px] font-black uppercase">
        <div className="flex flex-col gap-1.5">
          <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 border-2 border-black w-fit", config.ribbonBg)}>
            <FileText className="w-3 h-3" />
            Correlativas: {enrollment.prerequisites?.length || 0}
          </span>
          <span className="text-[9px] text-gray-500">
            {enrollment.schedules?.length || 0} Horarios Asignados
          </span>
        </div>

        {enrollment.finalGrade ? (
          <div className="flex items-center gap-1.5 bg-[var(--accent-mint)] border-2 border-black px-2 py-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Award className="w-3 h-3 text-black" />
            <span className="text-sm">{enrollment.finalGrade}/10</span>
          </div>
        ) : (
          <span className="text-[10px] underline underline-offset-2 opacity-60 hover:opacity-100 transition-opacity">
            Ver Detalle →
          </span>
        )}
      </div>
    </div>
  );
};