import React from "react";
import { Target, Plus } from "lucide-react";
import { CustomHeader } from "@/components/custom/CustomHeader";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { useGoals, useDeleteGoal } from "../hooks/useGoals";
import { useGoalStore } from "../store/useGoalStore";
import { GoalCard } from "../components/GoalCard";
import { GoalModal } from "../components/GoalModal";
import { DeleteGoalModal } from "../components/DeleteGoalModal";
import type { Goal } from "../domain/entities/goal.entity";
import { GoalDetailSheet } from "../components/GoalDetailSheet";

export const GoalsPage: React.FC = () => {
  const { data: goals = [], isLoading } = useGoals();
  const deleteMutation = useDeleteGoal();
  
  const {
    openEditGoal,
    openDeleteGoal,
    closeDeleteGoal,
    isDeleteGoalOpen,
    deleteGoalId
  } = useGoalStore();

  const handleCreate = () => openEditGoal("");
  const handleEdit = (goal: Goal) => openEditGoal(goal.id);
  
  const handleConfirmDelete = async () => {
    if (!deleteGoalId) return;
    await deleteMutation.mutateAsync(deleteGoalId);
    closeDeleteGoal();
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 bg-[var(--color-bg)] text-[var(--color-text)] min-h-screen">
      <CustomHeader
        title="Mis Metas"
        description="Definí tus objetivos a corto, mediano y largo plazo. Agrupá tus tareas para ver el progreso real."
        colorHeader="accent-primary"
        icon={<Plus className="w-5 h-5" />}
        buttonAction={handleCreate}
        colorButton="accent-mint"
        sizeButton={12}
      />

      {isLoading ? (
        <div className="py-20 flex justify-center">
          <CustomSpinner />
        </div>
      ) : goals.length === 0 ? (
        <div className="border-4 border-black p-8 bg-white text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] max-w-lg mx-auto mt-10 space-y-3">
          <div className="w-12 h-12 bg-sky-100 border-3 border-black mx-auto flex items-center justify-center">
            <Target className="w-6 h-6 text-sky-600" />
          </div>
          <p className="font-black uppercase text-xl text-black">Sin metas definidas</p>
          <p className="text-xs font-bold text-gray-500">
            ¡Creá tu primera meta para empezar a medir tu progreso!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-6 pb-16">
          {goals.map((goal) => (
            <GoalCard 
              key={goal.id} 
              goal={goal} 
              onEdit={handleEdit} 
              onDelete={openDeleteGoal} 
            />
          ))}
        </div>
      )}

      {/* MODALES CONECTADOS AL STORE */}
      <GoalModal />
      <DeleteGoalModal
        isOpen={isDeleteGoalOpen}
        onClose={closeDeleteGoal}
        onConfirm={handleConfirmDelete}
        isPending={deleteMutation.isPending}
      />
      <GoalDetailSheet />
    </div>
  );
};