import { useNavigate } from "react-router";
import { useUniversityStore } from "@/university/store/useUniversityStore";

export interface GradeItem {
  id: string;
  subject: string;
  grade: number;
  date: string;
}

export const GradesWidget = ({ grades }: { grades: GradeItem[] }) => {
  const navigate = useNavigate();
  const { openDetailEvaluation } = useUniversityStore();

  return (
    <div className="bg-(--accent-tertiary) border-4 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-black flex flex-col h-full">
      <div 
        onClick={() => navigate("/university/evaluations")}
        className="flex justify-between items-center mb-4 border-b-2 border-black pb-1 cursor-pointer hover:opacity-80 transition-opacity"
      >
        <h3 className="font-black uppercase text-sm">
          Últimas Notas 📝
        </h3>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            navigate("/university/evaluations");
          }}
          className="text-[9px] font-black uppercase border border-black px-1.5 py-0.5 bg-white hover:bg-black hover:text-white transition-colors"
        >
          Ver todas
        </button>
      </div>
      <div className="space-y-3 flex-1">
        {grades.length > 0 ? (
          grades.map((item) => (
            <div 
              key={item.id} 
              onClick={(e) => {
                e.stopPropagation();
                openDetailEvaluation(item.id);
              }}
              className="flex justify-between items-center group cursor-pointer hover:bg-black/5 p-1 transition-colors"
            >
              <div className="flex flex-col min-w-0 flex-1 mr-2">
                <span className="text-xs font-black uppercase truncate">
                  {item.subject}
                </span>
                <span className="text-[9px] font-bold opacity-60 italic">{item.date}</span>
              </div>
              <div className="text-xl font-black border-2 border-black bg-white px-2 group-hover:scale-110 transition-transform flex-shrink-0">
                {item.grade}
              </div>
            </div>
          ))
        ) : (
          <div className="py-6 text-center text-xs font-bold opacity-50 uppercase italic">
            No hay notas recientes registradas
          </div>
        )}
      </div>
    </div>
  );
};