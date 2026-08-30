import * as scheduleEntity from "../../domain/entities/schedule.entity";
import { useNavigate } from "react-router";
import { useUniversityStore } from "@/university/store/useUniversityStore";

interface Props {
  schedules: scheduleEntity.Schedule[];
}

export const ScheduleWidget = ({ schedules }: Props) => {
  const navigate = useNavigate();
  const { openDetailEnrollment } = useUniversityStore();
  

  return (
    <div className="bg-surface border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full">
      <div 
        onClick={() => navigate("/university/schedules")}
        className="p-4 border-b-4 border-black bg-(--accent-eighth) flex justify-between items-center cursor-pointer hover:opacity-85 transition-opacity"
      >
        <h3 className="font-black uppercase text-sm text-black">
          Horarios de hoy <span>🕒</span>
        </h3>
        <span className="text-[10px] font-black uppercase border border-black px-1.5 py-0.5 bg-white hover:bg-black hover:text-white transition-colors">
          Ver horarios
        </span>
      </div>
      <div className="flex-1 overflow-y-auto divide-y-4 divide-black max-h-[300px]">
        {schedules.length > 0 ? (
          schedules.map((schedule) => (
            <div 
              key={schedule.id} 
              onClick={(e) => {
                e.stopPropagation();
                openDetailEnrollment(schedule.enrollmentId);
              }}
              className="p-4 hover:bg-gray-50 transition-colors text-black cursor-pointer"
            >
              <div className="flex justify-between items-start mb-1">
                <span className="font-black text-sm uppercase leading-tight">
                  {schedule.subjectName}
                </span>
                <span className="text-[10px] font-black px-2 py-0.5 border-2 border-black bg-white uppercase">
                  {schedule.type}
                </span>
              </div>
              <div className="flex justify-between items-center text-[11px] font-bold opacity-70">
                <span>{schedule.timeRange}</span>
                <span className="italic">{schedule.location || 'Aula virtual'}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center text-xs font-bold opacity-40 uppercase italic">
            No hay clases programadas para hoy
          </div>
        )}
      </div>
    </div>
  );
};