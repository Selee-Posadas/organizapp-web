import { useNavigate } from "react-router";

export interface TaskItem {
  id: string;
  title: string;
  isCompleted: boolean;
  deadline?: string;
  daysUntil?: number;
  status?: string;
}

interface Props {
  tasks: TaskItem[];
  onToggleTask?: (id: string, isCompleted: boolean) => void;
}

export const TasksWidget = ({ tasks, onToggleTask }: Props) => {
  const navigate = useNavigate();

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>, task: TaskItem) => {
    e.stopPropagation();
    if (onToggleTask) {
      onToggleTask(task.id, task.isCompleted);
    }
  };

  const getDeadlineBadge = (task: TaskItem) => {
    if (task.daysUntil === undefined && !task.deadline) return null;
    if (task.daysUntil !== undefined) {
      if (task.daysUntil === 0) {
        return <span className="text-[9px] font-black text-amber-600 uppercase bg-amber-100 border border-black px-1.5 py-0.5">Hoy</span>;
      }
      if (task.daysUntil === 1) {
        return <span className="text-[9px] font-black text-amber-600 uppercase bg-amber-100 border border-black px-1.5 py-0.5">Mañana</span>;
      }
      if (task.daysUntil < 0) {
        return <span className="text-[9px] font-black text-red-600 uppercase bg-red-100 border border-black px-1.5 py-0.5">Vencido ({Math.abs(task.daysUntil)} d)</span>;
      }
      return <span className="text-[9px] font-bold text-black/75 uppercase bg-gray-100 border border-black px-1.5 py-0.5">Faltan {task.daysUntil} d</span>;
    }
    return <span className="text-[9px] font-bold text-red-500 uppercase">{task.deadline}</span>;
  };

  return (
    <div className="bg-surface border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-black flex flex-col h-full">
      <div 
        onClick={() => navigate("/university/evaluations")}
        className="p-3 border-b-4 border-black flex justify-between items-center bg-white cursor-pointer hover:bg-gray-50 transition-colors"
      >
        <h3 className="font-black uppercase text-xs">Tareas / Entregas 🚀</h3>
        <button 
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            navigate("/university/evaluations");
          }}
          className="text-[10px] font-black border-2 border-black px-2 py-0.5 hover:bg-black hover:text-white transition-colors cursor-pointer"
        >
          Ver más
        </button>
      </div>
      <div className="p-2 space-y-2 flex-1 overflow-y-auto max-h-[300px]">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <div
              key={task.id}
              onClick={() => onToggleTask && onToggleTask(task.id, task.isCompleted)}
              className="flex items-center justify-between gap-3 p-2.5 border-2 border-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <input
                  type="checkbox"
                  checked={task.isCompleted}
                  onChange={(e) => handleCheckboxChange(e, task)}
                  onClick={(e) => e.stopPropagation()}
                  className="w-5 h-5 border-2 border-black rounded-none checked:bg-(--accent-mint) appearance-none cursor-pointer flex-shrink-0 relative checked:after:content-['✓'] checked:after:absolute checked:after:inset-0 checked:after:flex checked:after:items-center checked:after:justify-center checked:after:text-black checked:after:font-black checked:after:text-xs"
                />
                <span
                  className={`text-xs font-black uppercase truncate ${
                    task.isCompleted ? "line-through opacity-40" : ""
                  }`}
                  title={task.title}
                >
                  {task.title}
                </span>
              </div>
              <div className="flex-shrink-0">
                {getDeadlineBadge(task)}
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center text-xs font-bold opacity-40 uppercase italic">
            No hay tareas pendientes próximas
          </div>
        )}
      </div>
    </div>
  );
};