import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";

type PomodoroMode = "work" | "break";

export const PomodoroWidget = () => {
  const WORK_TIME = 25 * 60; // 25 minutos
  const BREAK_TIME = 5 * 60; // 5 minutos

  const [mode, setMode] = useState<PomodoroMode>("work");
  const [timeLeft, setTimeLeft] = useState<number>(WORK_TIME);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      // Automáticamente cambiar de modo al terminar el contador
      setIsRunning(false);
      if (mode === "work") {
        setMode("break");
        setTimeLeft(BREAK_TIME);
      } else {
        setMode("work");
        setTimeLeft(WORK_TIME);
      }
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isRunning, timeLeft, mode, WORK_TIME, BREAK_TIME]);

  const switchMode = (newMode: PomodoroMode) => {
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(newMode === "work" ? WORK_TIME : BREAK_TIME);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(mode === "work" ? WORK_TIME : BREAK_TIME);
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
            onClick={() => switchMode("work")}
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
            onClick={() => switchMode("break")}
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

      <div className="p-4 flex flex-col items-center justify-center flex-1 bg-white space-y-3">
        <div className="text-center">
          <span className="text-[10px] font-black uppercase tracking-wider text-black/60 block mb-1">
            {mode === "work" ? "Tiempo de Concentración" : "Descanso Corto"}
          </span>
          <div className="text-4xl md:text-5xl font-black font-mono border-4 border-black bg-gray-50 px-6 py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] tracking-widest">
            {formatTime(timeLeft)}
          </div>
        </div>

        <div className="flex items-center gap-2 pt-1 w-full max-w-[220px]">
          <button
            type="button"
            onClick={() => setIsRunning(!isRunning)}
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
            onClick={handleReset}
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
