interface Task {
  id: string;
  title: string;
  isCompleted: boolean;
  deadline?: string;
}

export const TasksWidget = ({ tasks }: { tasks: Task[] }) => (
  <div className="bg-surface border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-black">
    <div className="p-3 border-b-4 border-black flex justify-between items-center bg-white">
      <h3 className="font-black uppercase text-xs">Tareas / Entregas 🚀</h3>
      <button className="text-[10px] font-black border-2 border-black px-2 hover:bg-black hover:text-white">Ver más</button>
    </div>
    <div className="p-2 space-y-2">
      {tasks.map((task) => (
        <div key={task.id} className="flex items-center gap-3 p-2 border-2 border-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <input 
            type="checkbox" 
            checked={task.isCompleted}
            className="w-4 h-4 border-2 border-black rounded-none checked:bg-(--accent-mint) appearance-none cursor-pointer"
            readOnly
          />
          <div className="flex flex-col overflow-hidden">
            <span className={`text-[11px] font-black uppercase truncate ${task.isCompleted ? 'line-through opacity-40' : ''}`}>
              {task.title}
            </span>
            {task.deadline && (
              <span className="text-[9px] font-bold text-red-500 uppercase">Faltan {task.deadline}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  </div>
);