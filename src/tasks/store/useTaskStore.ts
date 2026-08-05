import { create } from "zustand";

interface TaskState {
  selectedTaskId: string | null;
  isTaskDetailOpen: boolean;
  editingTaskId: string | null;
  deleteTaskId: string | null;
  isCreateTaskOpen: boolean;
  isEditTaskOpen: boolean;
  isDeleteTaskOpen: boolean;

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
}

export const useTaskStore = create<TaskState>((set) => ({
  selectedTaskId: null,
  editingTaskId: null,
  deleteTaskId: null,
  isCreateTaskOpen: false,
  isEditTaskOpen: false,
  isDeleteTaskOpen: false,
  isTaskDetailOpen: false,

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
  
}));