import { Play, Pause, RotateCcw, ChevronDown } from "lucide-react";
import { useGoals } from "../../../goals/hooks/useGoals";
import { useHabits } from "../../../habits/hooks/useHabits";
import { useEnrollments } from "../../hooks/useEnrollments";
import { usePomodoroStore } from "@/pomodoro/store/pomodoro.store";
import type { PomodoroEntity } from "@/pomodoro/store/pomodoro.types";

export const PomodoroWidget = () => {
  const mode = usePomodoroStore((state) => state.mode);
  const timeLeft = usePomodoroStore((state) => state.timeLeft);
  const isRunning = usePomodoroStore((state) => state.isRunning);
  const selectedEntity = usePomodoroStore((state) => state.selectedEntity);
  
  const setMode = usePomodoroStore((state) => state.setMode);
  const start = usePomodoroStore((state) => state.start);
  const pause = usePomodoroStore((state) => state.pause);
  const reset = usePomodoroStore((state) => state.reset);
  const setSelectedEntity = usePomodoroStore((state) => state.setSelectedEntity);

  const { data: goals = [] } = useGoals();
  const { habits = [] } = useHabits();
  const { data: enrollments = [] } = useEnrollments();

  const handleEntityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (!value) {
      setSelectedEntity(null);
      return;
    }

    const [type, id] = value.split('|');
    let name = "";

    if (type === "GOAL") {
      name = goals.find((g) => g.id === id)?.title || "";
    } else if (type === "HABIT") {
      name = habits.find((h) => h.id === id)?.name || "";
    } else if (type === "SUBJECT") {
      name = enrollments.find((en) => en.id === id)?.subjectName || "";
    }

    setSelectedEntity({ type: type as PomodoroEntity['type'], id, name });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div className="bg-surface border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-black flex flex-col h-full overflow-hidden">
      <div className="p-3 border-b-4 border-black bg-(--accent-mint) flex justify-between items-center">
        <h3 className="font-black uppercase text-xs">
          Pomodoro 🍅
        </h3>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setMode("work")}
            className={`text-[9px] font-black uppercase px-2 py-0.5 border border-black cursor-pointer transition-colors ${
              mode === "work"
                ? "bg-black text-white"
                : "bg-white text-black hover:bg-gray-100"
            }`}
          >
            25 min
          </button>
          <button
            type="button"
            onClick={() => setMode("break")}
            className={`text-[9px] font-black uppercase px-2 py-0.5 border border-black cursor-pointer transition-colors ${
              mode === "break"
                ? "bg-black text-white"
                : "bg-white text-black hover:bg-gray-100"
            }`}
          >
            5 min
          </button>
        </div>
      </div>

      <div className="p-4 flex flex-col items-center justify-center flex-1 bg-white space-y-3 relative">
        {/* Entity Selector */}
        <div className="w-full max-w-55 relative">
          <select
            value={selectedEntity ? `${selectedEntity.type}|${selectedEntity.id}` : ""}
            onChange={handleEntityChange}
            className="w-full appearance-none bg-white border-2 border-black font-bold text-[10px] uppercase py-1.5 px-2 pr-8 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] outline-none cursor-pointer"
          >
            <option value="">-- Sin objetivo --</option>
            {goals.length > 0 && (
              <optgroup label="Metas">
                {goals.map((g) => (
                  <option key={`goal-${g.id}`} value={`GOAL|${g.id}`}>
                    {g.title}
                  </option>
                ))}
              </optgroup>
            )}
            {habits.length > 0 && (
              <optgroup label="Hábitos">
                {habits.map((h) => (
                  <option key={`habit-${h.id}`} value={`HABIT|${h.id}`}>
                    {h.name}
                  </option>
                ))}
              </optgroup>
            )}
            {enrollments.length > 0 && (
              <optgroup label="Materias">
                {enrollments.map((en) => (
                  <option key={`subject-${en.id}`} value={`SUBJECT|${en.id}`}>
                    {en.subjectName || 'Materia'}
                  </option>
                ))}
              </optgroup>
            )}
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" size={14} />
        </div>

        <div className="text-center pt-2">
          <span className="text-[10px] font-black uppercase tracking-wider text-black/60 block mb-1">
            {mode === "work" ? "Tiempo de Concentración" : "Descanso Corto"}
          </span>
          <div className="text-4xl md:text-5xl font-black font-mono border-4 border-black bg-gray-50 px-6 py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] tracking-widest">
            {formatTime(timeLeft)}
          </div>
        </div>

        <div className="flex items-center gap-2 w-full max-w-55">
          <button
            type="button"
            onClick={isRunning ? pause : start}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 border-2 border-black font-black uppercase text-xs shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer ${
              isRunning
                ? "bg-amber-300 text-black"
                : "bg-(--accent-mint) text-black"
            }`}
          >
            {isRunning ? (
              <>
                <Pause size={14} /> Pausar
              </>
            ) : (
              <>
                <Play size={14} /> Iniciar
              </>
            )}
          </button>
          <button
            type="button"
            onClick={reset}
            title="Reiniciar temporizador"
            className="py-2 px-3 bg-gray-200 hover:bg-gray-300 border-2 border-black font-black uppercase text-xs shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
