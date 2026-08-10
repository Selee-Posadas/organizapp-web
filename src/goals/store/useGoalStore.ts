import { create } from 'zustand';

interface GoalState{
    selectedGoalId: string | null;
    editingGoalId: string | null;
    isEditGoalOpen: boolean;
    isDeleteGoalOpen: boolean;
    deleteGoalId: string | null;

    setSelectedGoalId: (id: string | null) => void;
    setEditingGoalId: (id: string | null) => void;
    openEditGoal: (id: string) => void;
    closeEditGoal: () => void;
    openDeleteGoal: (id: string) => void;
    closeDeleteGoal: () => void;

}

export const useGoalStore = create<GoalState>((set) => ({
    selectedGoalId: null,
    editingGoalId: null,
    isEditGoalOpen: false,
    isDeleteGoalOpen: false,
    deleteGoalId: null,
    setSelectedGoalId(id) {set({ selectedGoalId: id })},
    setEditingGoalId(id) {set({ editingGoalId: id })},
    openEditGoal(id) {set({ isEditGoalOpen: true, editingGoalId: id })},
    closeEditGoal() {set({ isEditGoalOpen: false, editingGoalId: null })},
    openDeleteGoal(id) {set({ isDeleteGoalOpen: true, deleteGoalId: id })},
    closeDeleteGoal() {set({ isDeleteGoalOpen: false, deleteGoalId: null })},
}))