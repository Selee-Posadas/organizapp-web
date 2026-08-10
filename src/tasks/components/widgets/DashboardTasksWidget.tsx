import React from "react";
import { useNavigate } from "react-router";
import { useTasks } from "@/tasks/hooks/useTasks";
import { CheckSquare, ArrowRight } from "lucide-react";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { CardTaskWidget } from "@/university/components/widgets/CardTaskWidget";
import { toggleTaskStatusAction } from "@/tasks/actions/toggle-task-status.action";

export const DashboardTasksWidget: React.FC = () => {
  const { data: allTasks = [], isLoading } = useTasks();
  const navigate = useNavigate();

  const upcomingTasks = allTasks
    .filter((task) => task.status !== "COMPLETED")
    .sort((a, b) => {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    })
    .slice(0, 5);

  const handleToggleTask = async (taskId: string, currentStatus: string) => {
    await toggleTaskStatusAction(taskId, currentStatus);
  };

  return (
    <div className="border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full">
      <div className="border-b-4 border-black p-4 bg-pink-200 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <CheckSquare className="w-5 h-5 text-black" />
          <h2 className="font-black uppercase text-md text-black">Próximas Tareas</h2>
        </div>
        <button 
          onClick={() => navigate("/planning/tasks")}
          className="p-1 bg-white border-2 border-black hover:bg-amber-100 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
        >
          <ArrowRight className="w-4 h-4 text-black" />
        </button>
      </div>

      <div className="p-4 flex-1 flex flex-col gap-3 overflow-y-auto">
        {isLoading ? (
          <div className="py-8 flex justify-center">
            <CustomSpinner />
          </div>
        ) : upcomingTasks.length > 0 ? (
          upcomingTasks.map((task) => (
            <CardTaskWidget
              key={task.id}
              task={task}
              onToggle={handleToggleTask}
               onEdit={() => {}} 
              onDelete={() => {}}
            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-8 text-center opacity-60">
            <CheckSquare className="w-8 h-8 mb-2" />
            <p className="text-xs font-black uppercase">Todo al día</p>
            <p className="text-[10px] font-bold">No hay tareas urgentes pendientes</p>
          </div>
        )}
      </div>
    </div>
  );
}