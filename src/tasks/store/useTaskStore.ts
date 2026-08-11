import { create } from "zustand";

interface TaskState {
  selectedTaskId: string | null;
  isTaskDetailOpen: boolean;
  editingTaskId: string | null;
  deleteTaskId: string | null;
  isCreateTaskOpen: boolean;
  isEditTaskOpen: boolean;
  isDeleteTaskOpen: boolean;

  preselectedGoalId: string | null;
  isNewTaskOpen: boolean;

  selectedDate: string | null;
  isDateDetailOpen: boolean;
  
  openNewTask: (goalId?: string) => void;
  closeNewTask: () => void;

  setSelectedTaskId: (id: string | null) => void;
 
  setEditingTaskId: (id: string | null) => void;
  setDeleteTaskId: (id: string | null) => void;

  openCreateTask: () => void;
  closeCreateTask: () => void;
  closeEditTask: () => void;
  openDeleteTask: (id: string) => void;
  closeDeleteTask: () => void;

  setIsTaskDetailOpen: (isOpen: boolean) => void;
  openEditTask: (id: string) => void;
  openTaskDetail: (id: string) => void;
  closeTaskDetail: () => void;

  
  setSelectedDate: (date: string) => void;
  clearSelectedDate: () => void;
  openDateDetail: () => void;
  closeDateDetail: () => void;
}

export const useTaskStore = create<TaskState>((set) => ({
  selectedTaskId: null,
  editingTaskId: null,
  deleteTaskId: null,
  isCreateTaskOpen: false,
  isEditTaskOpen: false,
  isDeleteTaskOpen: false,
  isTaskDetailOpen: false,

  preselectedGoalId: null,
  isNewTaskOpen: false,

  selectedDate: null,
  isDateDetailOpen: false,

  openNewTask: (goalId?: string) => set({ isNewTaskOpen: true, preselectedGoalId: goalId || null }),
  closeNewTask: () => set({ isNewTaskOpen: false, preselectedGoalId: null }),

  setSelectedTaskId: (id) => set({ selectedTaskId: id }),
  setEditingTaskId: (id) => set({ editingTaskId: id }),
  setDeleteTaskId: (id) => set({ deleteTaskId: id }),

  openCreateTask: () => set({ isCreateTaskOpen: true }),
  closeCreateTask: () => set({ isCreateTaskOpen: false }),
  openEditTask: (id) => set({ isEditTaskOpen: true, editingTaskId: id }),
  closeEditTask: () => set({ isEditTaskOpen: false, editingTaskId: null }),
  openDeleteTask: (id) => set({ isDeleteTaskOpen: true, deleteTaskId: id }),
  closeDeleteTask: () => set({ isDeleteTaskOpen: false, deleteTaskId: null }),

  setIsTaskDetailOpen: (isOpen) => set({ isTaskDetailOpen: isOpen }),
  openTaskDetail: (id) => set({ isTaskDetailOpen: true, selectedTaskId: id }),
  closeTaskDetail: () => set({ isTaskDetailOpen: false, selectedTaskId: null }),
  
  setSelectedDate: (date) => set({ selectedDate: date, isDateDetailOpen: true }),
  clearSelectedDate: () => set({ selectedDate: null, isDateDetailOpen: false }),
  
  openDateDetail: () => set({ isDateDetailOpen: true }),
  closeDateDetail: () => set({ isDateDetailOpen: false, selectedDate: null }),
  
}));