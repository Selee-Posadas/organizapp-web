
import { create } from 'zustand';

interface UniversityState {
  selectedCareerId: string | null;

  isNewEnrollmentOpen: boolean;
  isEditEnrollmentOpen: boolean;
  editingEnrollmentId: string | null;
  isDeleteEnrollmentOpen: boolean;
  deleteEnrollmentId: string | null;
  
  setSelectedCareerId: (id: string | null) => void;
  openNewEnrollment: () => void;
  closeNewEnrollment: () => void;
  openEditEnrollment: (id: string) => void;
  closeEditEnrollment: () => void;
  openDeleteEnrollment: (id: string) => void;
  closeDeleteEnrollment: () => void;
}

export const useUniversityStore = create<UniversityState>((set) => ({
  selectedCareerId: null,
  isNewEnrollmentOpen: false,
  isEditEnrollmentOpen: false,
  editingEnrollmentId: null,
  isDeleteEnrollmentOpen: false,
  deleteEnrollmentId: null,

  setSelectedCareerId: (id) => set({ selectedCareerId: id }),
  openNewEnrollment: () => set({ isNewEnrollmentOpen: true }),
  closeNewEnrollment: () => set({ isNewEnrollmentOpen: false }),
  openEditEnrollment: (id) => set({ isEditEnrollmentOpen: true, editingEnrollmentId: id }),
  closeEditEnrollment: () => set({ isEditEnrollmentOpen: false, editingEnrollmentId: null }),
  openDeleteEnrollment: (id) => set({ isDeleteEnrollmentOpen: true, deleteEnrollmentId: id }),
  closeDeleteEnrollment: () => set({ isDeleteEnrollmentOpen: false, deleteEnrollmentId: null }),
}));