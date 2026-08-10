import React from "react";
import { Plus } from "lucide-react";
import { CustomHeader } from "@/components/custom/CustomHeader";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { useHabits } from "../hooks/useHabits";
import { useHabitStore } from "../store/useHabitStore";
import { HabitTrackerTable } from "../components/HabitTrackerTable";
import { NewHabitModal } from "../components/NewHabitModal";
import { EditHabitModal } from "../components/EditHabitModal";
import { DeleteHabitModal } from "../components/DeleteHabitModal";
import { HabitDetailSheet } from "../components/HabitDetailSheet";
import type { Habit } from "../domain/entities/habit.entity";

export const HabitsPage: React.FC = () => {
  const { habits, isLoading, toggleHabit, isToggling, updateHabit, isUpdating, deleteHabit, isDeleting } = useHabits();
  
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

  const handleToggleDate = async (id: string, dateStr: string) => {
    try {
      await toggleHabit({ id, dateStr });
    } catch (error) {
      console.error("Error al registrar día:", error);
    }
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
    <div className="p-4 sm:p-6 md:p-8 space-y-8 bg-[var(--color-bg)] text-[var(--color-text)] min-h-screen">
      <CustomHeader
        title="Hábitos Diarios"
        description="Construí disciplina día a día. Matriz semanal de seguimiento de hábitos."
        colorHeader="accent-primary"
        icon={<Plus className="w-5 h-5" />}
        buttonAction={openNewHabit}
        colorButton="accent-mint"
        sizeButton={12}
      />

      {isLoading ? (
        <div className="py-20 flex justify-center">
          <CustomSpinner />
        </div>
      ) : habits.length === 0 ? (
        <div className="border-4 border-black p-8 bg-white text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] max-w-lg mx-auto mt-10 space-y-3">
          <p className="font-black uppercase text-xl text-black">Sin hábitos registrados</p>
          <p className="text-xs font-bold text-gray-500">
            ¡Creá tu primer hábito diario para empezar a medir tus rachas!
          </p>
        </div>
      ) : (
        <div className="pt-2 pb-16">
          <HabitTrackerTable
            habits={habits}
            onToggleDate={handleToggleDate}
            onEdit={openEditHabit}
            onDelete={openDeleteHabit}
            onSelectHabit={openDetailSheet}
            isToggling={isToggling}
          />
        </div>
      )}

      {/* MODALES Y SHEETS CONECTADOS AL STORE */}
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

      <HabitDetailSheet habit={selectedHabitForDetail} isOpen={isDetailSheetOpen} onClose={closeDetailSheet}/>
    </div>
  );
};