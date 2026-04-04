import type { Enrollment } from "@/university/domain/entities/enrollment.entity";

export const ProgressWidget = ({ enrollments }: { enrollments: Enrollment[] }) => {
  const approved = enrollments.filter(e => e.isApproved()).length;
  const total = enrollments.length;
  const percentage = total > 0 ? Math.round((approved / total) * 100) : 0;

  return (
    <div className="text-black">
      <h3 className="font-black uppercase text-[10px] mb-2 opacity-60 text-black">Carrera Completada</h3>
      <div className="flex items-center gap-4">
        <span className="text-4xl font-black italic">{percentage}%</span>
        <div className="flex-1 h-6 border-4 border-black bg-white overflow-hidden shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <div 
            className="h-full bg-(--accent-mint) border-r-4 border-black transition-all duration-1000" 
            style={{ width: `${percentage}%` }} 
          />
        </div>
      </div>
    </div>
  );
};