// src/categories/stores/useCategoryStore.ts

import { create } from 'zustand';

interface CategoryState {
  selectedCategoryId: string | null;
  editingCategoryId: string | null;
  deleteCategoryId: string | null;

  isCreateCategoryOpen: boolean;
  isEditCategoryOpen: boolean;
  isDeleteCategoryOpen: boolean;
  isCategoryDetailOpen: boolean;

  setSelectedCategoryId: (id: string | null) => void;
  setEditingCategoryId: (id: string | null) => void;
  setDeleteCategoryId: (id: string | null) => void;

  openCreateCategory: () => void;  
  closeCreateCategory: () => void; 

  openEditCategory: (id: string) => void;
  closeEditCategory: () => void;

  openDeleteCategory: (id: string) => void;
  closeDeleteCategory: () => void;

  setIsCategoryDetailOpen: (isOpen: boolean) => void;
  openCategoryDetail: (id: string) => void;
  closeCategoryDetail: () => void;
}

export const useCategoryStore = create<CategoryState>((set) => ({
  selectedCategoryId: null,
  editingCategoryId: null,
  deleteCategoryId: null,

  isCreateCategoryOpen: false, 
  isEditCategoryOpen: false,
  isDeleteCategoryOpen: false,
  isCategoryDetailOpen: false,

  setSelectedCategoryId: (id) => set({ selectedCategoryId: id }),
  setEditingCategoryId: (id) => set({ editingCategoryId: id }),
  setDeleteCategoryId: (id) => set({ deleteCategoryId: id }),

  openCreateCategory: () => set({ isCreateCategoryOpen: true }),
  closeCreateCategory: () => set({ isCreateCategoryOpen: false }),

  openEditCategory: (id) => set({ isEditCategoryOpen: true, editingCategoryId: id }),
  closeEditCategory: () => set({ isEditCategoryOpen: false, editingCategoryId: null }),

  openDeleteCategory: (id) => set({ isDeleteCategoryOpen: true, deleteCategoryId: id }),
  closeDeleteCategory: () => set({ isDeleteCategoryOpen: false, deleteCategoryId: null }),

  setIsCategoryDetailOpen: (isOpen) => set({ isCategoryDetailOpen: isOpen }),
  openCategoryDetail: (id) => set({ isCategoryDetailOpen: true, selectedCategoryId: id }),
  closeCategoryDetail: () => set({ isCategoryDetailOpen: false, selectedCategoryId: null }),
}));