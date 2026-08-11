import React from "react";
import { useHabits } from "@/habits/hooks/useHabits";
// 👇 1. Agregamos Edit3 y Trash2 a las importaciones
import { CheckCircle2, Circle, Flame, ArrowRight, Plus, Edit3, Trash2 } from "lucide-react";
import { useNavigate } from "react-router";
import { useHabitStore } from "@/habits/store/useHabitStore";
import type { Habit } from "@/habits/domain/entities/habit.entity";
import { HabitDetailSheet } from "../HabitDetailSheet";
import { NewHabitModal } from "../NewHabitModal";
import { EditHabitModal } from "../EditHabitModal";
import { DeleteHabitModal } from "../DeleteHabitModal";

export const HabitsWidget: React.FC = () => {
  const { habits, toggleHabit, isToggling, isLoading, updateHabit, isUpdating, deleteHabit, isDeleting } = useHabits();
  const navigate = useNavigate();

  // 👇 2. Extraemos TODAS las variables necesarias del store (Asegurate de tenerlas en tu useHabitStore)
  const {
    openNewHabit,
    editingHabit,
    isEditHabitOpen,
    closeEditHabit,
    deletingHabitId,
    isDeleteHabitOpen,
    closeDeleteHabit,
    openEditHabit,
    openDeleteHabit,
    openDetailSheet,
    selectedHabitForDetail,
    isDetailSheetOpen,
    closeDetailSheet
  } = useHabitStore();

  const todayIso = new Date().toISOString().split("T")[0];

  const handleToggle = async (id: string) => {
    await toggleHabit({ id, dateStr: todayIso });
  };

  const handleSaveEdit = async (id: string, data: Partial<Habit>) => {
    await updateHabit({ id, data });
    closeEditHabit();
  };

  const handleConfirmDelete = async () => {
    if (!deletingHabitId) return;
    await deleteHabit(deletingHabitId);
    closeDeleteHabit();
  };

  return (
    <div className="border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full">
      <div className="border-b-4 border-black p-4 bg-[var(--accent-tertiary)] flex justify-between items-center shrink-0">
        <h2 className="font-black uppercase text-md text-black">Hábitos de Hoy</h2>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => openNewHabit()}
            className="p-1 bg-[var(--accent-mint)] border-2 border-black hover:bg-emerald-300 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
            title="Nuevo Hábito"
          >
            <Plus className="w-4 h-4 text-black stroke-[3]" />
          </button>
          <button
            onClick={() => navigate("/planning/habits")}
            className="p-1 bg-white border-2 border-black hover:bg-amber-100 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
            title="Ver todos los hábitos"
          >
            <ArrowRight className="w-4 h-4 text-black" />
          </button>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col gap-3 overflow-y-auto">
        {isLoading ? (
          <p className="text-xs font-bold text-gray-500 text-center py-4">Cargando...</p>
        ) : habits.length === 0 ? (
          <p className="text-xs font-bold text-gray-500 text-center py-4">No hay hábitos creados.</p>
        ) : (
          habits.map((habit) => {
            const isDoneToday = habit.completedDates.includes(todayIso);

            return (
              <div
                key={habit.id}
                onClick={() => openDetailSheet(habit)}
                className={`group flex items-center justify-between p-3 border-3 border-black transition-all cursor-pointer ${isDoneToday ? "bg-[var(--accent-mint)]" : "bg-gray-50 hover:bg-gray-100"
                  }`}
              >
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={isToggling}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggle(habit.id);
                    }}
                    className="shrink-0 cursor-pointer hover:scale-110 transition-transform"
                  >
                    {isDoneToday ? (
                      <CheckCircle2 className="w-5 h-5 text-black stroke-[3]" />
                    ) : (
                      <Circle className="w-5 h-5 text-black" />
                    )}
                  </button>
                  <span className={`font-bold text-sm text-black ${isDoneToday ? "line-through opacity-80" : ""}`}>
                    {habit.name}
                  </span>
                </div>

                <div className="flex items-center gap-2">

                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openEditHabit(habit);
                      }}
                      className="p-1 hover:bg-amber-200 border-2 border-transparent hover:border-black hover:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-black" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openDeleteHabit(habit.id);
                      }}
                      className="p-1 hover:bg-red-300 border-2 border-transparent hover:border-black hover:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-black" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1 bg-amber-100 border-2 border-black px-1.5 py-0.5 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] shrink-0">
                    <Flame className="w-3.5 h-3.5 text-orange-600 fill-orange-500" />
                    <span className="font-black text-xs text-black">{habit.currentStreak}</span>
                  </div>

                </div>
              </div>
            );
          })
        )}
      </div>

      <HabitDetailSheet
        isOpen={isDetailSheetOpen}
        habit={selectedHabitForDetail}
        onClose={closeDetailSheet}
      />
      <NewHabitModal />
      <EditHabitModal
        isOpen={isEditHabitOpen}
        habit={editingHabit}
        onClose={closeEditHabit}
        onSave={handleSaveEdit}
        isPending={isUpdating}
      />

      <DeleteHabitModal
        isOpen={isDeleteHabitOpen}
        onClose={closeDeleteHabit}
        onConfirm={handleConfirmDelete}
        isPending={isDeleting}
      />
    </div>
  );
};