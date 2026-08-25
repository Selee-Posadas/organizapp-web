import { useEffect, useRef } from 'react';
import { usePomodoroStore } from '../store/pomodoro.store';
import { useSaveFocusSession } from '../hooks/useSaveFocusSession';
import { toast } from 'sonner';

export const PomodoroGlobalRunner = () => {
  const tick = usePomodoroStore((state) => state.tick);
  const isRunning = usePomodoroStore((state) => state.isRunning);
  const timeLeft = usePomodoroStore((state) => state.timeLeft);
  const targetTimestamp = usePomodoroStore((state) => state.targetTimestamp);
  const selectedEntity = usePomodoroStore((state) => state.selectedEntity);
  const workDuration = usePomodoroStore((state) => state.workDuration);
  const mode = usePomodoroStore((state) => state.mode);

  const { mutate: saveSession } = useSaveFocusSession();
  const prevIsRunning = useRef(isRunning);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && targetTimestamp) {
      interval = setInterval(() => {
        tick();
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, targetTimestamp, tick]);

  useEffect(() => {
    if (prevIsRunning.current && !isRunning && timeLeft === 0 && mode === 'work') {
      const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
      audio.play().catch((e) => console.error('Audio play failed:', e));

      toast.success('¡Sesión registrada!', {
        className: 'border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-[#A3E635] text-black font-black uppercase text-sm rounded-none',
        duration: 4000,
      });

      saveSession({
        durationMinutes: Math.floor(workDuration / 60),
        entityType: selectedEntity?.type,
        entityId: selectedEntity?.id,
      });
    }

    prevIsRunning.current = isRunning;
  }, [isRunning, timeLeft, mode, workDuration, selectedEntity, saveSession]);

  return null;
};
