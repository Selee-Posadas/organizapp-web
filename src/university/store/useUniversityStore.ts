
import { create } from 'zustand';

interface UniversityState {
  selectedCareerId: string | null;

  isNewEnrollmentOpen: boolean;
  isEditEnrollmentOpen: boolean;
  editingEnrollmentId: string | null;
  isDeleteEnrollmentOpen: boolean;
  deleteEnrollmentId: string | null;
  selectedContactId: string | null;
  selectedSubjectId: string | null;
  isNewContactOpen: boolean;
  isEditContactOpen: boolean;
  isDeleteContactOpen: boolean;
  deleteContactId: string | null;
  editingContactId: string | null;

  setSelectedCareerId: (id: string | null) => void;
  openNewEnrollment: () => void;
  closeNewEnrollment: () => void;
  openEditEnrollment: (id: string) => void;
  closeEditEnrollment: () => void;
  openDeleteEnrollment: (id: string) => void;
  closeDeleteEnrollment: () => void;
  setSelectedSubjectId: (id: string | null) => void;
  setSelectedContactId: (id: string | null) => void;
  openNewContact: () => void;
  closeNewContact: () => void;
  openEditContact: (id: string) => void;
  closeEditContact: () => void;
  openDeleteContact: (id: string) => void;
  closeDeleteContact: () => void;
}

export const useUniversityStore = create<UniversityState>((set) => ({
  selectedCareerId: null,
  isNewEnrollmentOpen: false,
  isEditEnrollmentOpen: false,
  editingEnrollmentId: null,
  isDeleteEnrollmentOpen: false,
  deleteEnrollmentId: null,
  selectedSubjectId: null,
  selectedContactId: null,
  isNewContactOpen: false,
  isEditContactOpen: false,
  isDeleteContactOpen: false,
  deleteContactId: null,
  editingContactId: null,

  setSelectedCareerId: (id) => set({ selectedCareerId: id }),
  openNewEnrollment: () => set({ isNewEnrollmentOpen: true }),
  closeNewEnrollment: () => set({ isNewEnrollmentOpen: false }),
  openEditEnrollment: (id) => set({ isEditEnrollmentOpen: true, editingEnrollmentId: id }),
  closeEditEnrollment: () => set({ isEditEnrollmentOpen: false, editingEnrollmentId: null }),
  openDeleteEnrollment: (id) => set({ isDeleteEnrollmentOpen: true, deleteEnrollmentId: id }),
  closeDeleteEnrollment: () => set({ isDeleteEnrollmentOpen: false, deleteEnrollmentId: null }),
  setSelectedSubjectId(id) {set({ selectedSubjectId: id })},
  setSelectedContactId(id) {set({ selectedContactId: id })},
  openNewContact: () => set({ isNewContactOpen: true }),
  closeNewContact: () => set({ isNewContactOpen: false }),
  openEditContact: (id) => set({ isEditContactOpen: true, editingContactId: id }),
  closeEditContact: () => set({ isEditContactOpen: false, editingContactId: null }),
  openDeleteContact: (id) => set({ isDeleteContactOpen: true, deleteContactId: id }),
  closeDeleteContact: () => set({ isDeleteContactOpen: false, deleteContactId: null }),
}));