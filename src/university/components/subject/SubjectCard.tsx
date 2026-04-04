
import { cn } from "@/lib/utils";
import { Enrollment } from "../../domain/entities/enrollment.entity";

interface Props {
  enrollment: Enrollment;
  className?: string;
  onClick?: () => void;
}

export const SubjectCard = ({ enrollment, className, onClick }: Props) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const isApproved = enrollment.isApproved();

  const statusConfig: Record<string, { bg: string, text: string, ribbon: string }> = {
    APPROVED: { bg: 'bg-white', text: 'text-black', ribbon: 'bg-[var(--accent-mint)]' },
    ENROLLED: { bg: 'bg-[var(--accent-tertiary)]', text: 'text-black', ribbon: 'bg-[var(--accent-tertiary)] border-dashed border-black border-2' },
    PENDING:  { bg: 'bg-white', text: 'text-black/60', ribbon: 'bg-gray-100' },
  };

  const config = statusConfig[enrollment.status] || statusConfig.PENDING;

  return (
    <div 
    onClick={onClick}
    className={cn(
      "border-4 border-black p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden transition-transform hover:-translate-y-1",
      config.bg,
      config.text,
      className
    )}>
      

      <div className={cn(
        "absolute top-0 right-0 px-4 py-1.5 border-l-4 border-b-4 border-black rounded-bl-full text-[10px] font-black uppercase flex items-center gap-1.5 text-black",
        config.ribbon
      )}>
        {enrollment.status === 'APPROVED' && <span>✅</span>}
        {enrollment.status === 'ENROLLED' && <span>📖</span>}
        <span>{enrollment.status}</span>
      </div>


      <div className="pt-6 space-y-1 mb-6">
        <h3 className="text-2xl font-black uppercase tracking-tighter leading-none border-b-4 border-black pb-1 inline-block">
          {enrollment.subjectName}
        </h3>
        <p className="text-xs font-bold uppercase opacity-70 italic">
          Cursa {enrollment.academicYear}° Año
        </p>
      </div>


      <div className="border-t-4 border-black border-dashed my-4" />


      <div className="flex justify-between items-center text-[11px] font-bold uppercase">
        <span>Correlativas: {enrollment.prerequisites.length} requeridas</span>
        {enrollment.finalGrade && (
          <div className="flex items-center gap-2">
            <span>Nota Final:</span>
            <span className="text-4xl font-black italic border-2 border-black bg-white px-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black">
              {enrollment.finalGrade}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};