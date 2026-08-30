import { useNavigate } from "react-router";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import type { AcademicEvaluation } from "../../domain/entities/academic-evaluation.entity";

interface Props {
  evaluations: AcademicEvaluation[];
}

export const UpcomingDeliveriesWidget = ({ evaluations }: Props) => {
  const navigate = useNavigate();
  const { openDetailEvaluation } = useUniversityStore();

  const upcoming = evaluations
    .filter((ev) => ev.daysUntil >= 0 && ev.status !== "PASSED")
    .sort((a, b) => a.daysUntil - b.daysUntil)
    .slice(0, 4);

  const getBadgeColor = (type: string) => {
    switch (type) {
      case "PARTIAL":
      case "FINAL":
        return "bg-red-100 text-red-800 border-red-900";
      case "TP":
      case "PROJECT":
        return "bg-blue-100 text-blue-800 border-blue-900";
      default:
        return "bg-amber-100 text-amber-800 border-amber-900";
    }
  };

  return (
    <div className="bg-surface border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-black flex flex-col h-full">
      <div
        onClick={() => navigate("/university/evaluations")}
        className="p-3 border-b-4 border-black bg-(--accent-sixth) flex justify-between items-center cursor-pointer hover:opacity-85 transition-opacity"
      >
        <h3 className="font-black uppercase text-xs">
          Próximas Entregas ⏰
        </h3>
        <span className="text-[9px] font-black uppercase bg-white border border-black px-1.5 py-0.5">
          Ver todas
        </span>
      </div>

      <div className="p-3 space-y-2.5 flex-1 overflow-y-auto max-h-[300px]">
        {upcoming.length > 0 ? (
          upcoming.map((item) => (
            <div
              key={item.id}
              onClick={(e) => {
                e.stopPropagation();
                openDetailEvaluation(item.id);
              }}
              className="flex items-center justify-between p-2.5 border-2 border-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer gap-2"
            >
              <div className="flex flex-col min-w-0 flex-1">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span
                    className={`text-[9px] font-black uppercase border px-1.5 py-0.2 ${getBadgeColor(
                      item.type
                    )}`}
                  >
                    {item.typeLabel}
                  </span>
                  <span className="text-[10px] font-bold opacity-60 truncate">
                    {item.careerName}
                  </span>
                </div>
                <span className="text-xs font-black uppercase truncate">
                  {item.subjectName || "Materia"}
                </span>
                <span className="text-[10px] font-bold opacity-75 italic">
                  📅 {item.formattedDate}
                </span>
              </div>

              <div className="flex-shrink-0 text-right">
                {item.daysUntil === 0 ? (
                  <span className="text-[10px] font-black uppercase bg-amber-200 border-2 border-black px-2 py-1 block">
                    Hoy
                  </span>
                ) : item.daysUntil === 1 ? (
                  <span className="text-[10px] font-black uppercase bg-amber-100 border-2 border-black px-2 py-1 block">
                    Mañana
                  </span>
                ) : (
                  <span className="text-[10px] font-black uppercase bg-gray-100 border-2 border-black px-2 py-1 block">
                    En {item.daysUntil} días
                  </span>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="py-8 text-center text-xs font-bold opacity-40 uppercase italic">
            No hay entregas próximas pendientes
          </div>
        )}
      </div>
    </div>
  );
};
