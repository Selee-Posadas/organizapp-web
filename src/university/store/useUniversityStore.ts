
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

  isNewResourceOpen: boolean;
  isEditResourceOpen: boolean;
  editingResourceId: string | null;
  isDeleteResourceOpen: boolean;
  deleteResourceId: string | null;
  selectedResourceId: string | null;

  isNewEvaluationOpen: boolean;
  isEditEvaluationOpen: boolean;
  editingEvaluationId: string | null;
  isDeleteEvaluationOpen: boolean;
  deleteEvaluationId: string | null;
  selectedEvaluationId: string | null;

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

  openNewResource: () => void;
  closeNewResource: () => void;
  openEditResource: (id: string) => void;
  closeEditResource: () => void;
  openDeleteResource: (id: string) => void;
  closeDeleteResource: () => void;
  setSelectedResourceId: (id: string | null) => void;

  setSelectedEvaluationId: (id: string | null) => void;
  openNewEvaluation: () => void;
  closeNewEvaluation: () => void;
  openEditEvaluation: (id: string) => void;
  closeEditEvaluation: () => void;
  openDeleteEvaluation: (id: string) => void;
  closeDeleteEvaluation: () => void;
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

  isNewResourceOpen: false,
  isEditResourceOpen: false,
  editingResourceId: null,
  isDeleteResourceOpen: false,
  deleteResourceId: null,
  selectedResourceId: null,

  isNewEvaluationOpen: false,
  isEditEvaluationOpen: false,
  editingEvaluationId: null,
  isDeleteEvaluationOpen: false,
  deleteEvaluationId: null,
  selectedEvaluationId: null,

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

  openNewResource: () => set({ isNewResourceOpen: true }),
  closeNewResource: () => set({ isNewResourceOpen: false }),
  openEditResource: (id) => set({ isEditResourceOpen: true, editingResourceId: id }),
  closeEditResource: () => set({ isEditResourceOpen: false, editingResourceId: null }),
  openDeleteResource: (id) => set({ isDeleteResourceOpen: true, deleteResourceId: id }),
  closeDeleteResource: () => set({ isDeleteResourceOpen: false, deleteResourceId: null }),
  setSelectedResourceId(id) {set({ selectedResourceId: id })},

  setSelectedEvaluationId(id) {set({ selectedEvaluationId: id })},
  openNewEvaluation: () => set({ isNewEvaluationOpen: true }),
  closeNewEvaluation: () => set({ isNewEvaluationOpen: false }),
  openEditEvaluation: (id) => set({ isEditEvaluationOpen: true, editingEvaluationId: id }),
  closeEditEvaluation: () => set({ isEditEvaluationOpen: false, editingEvaluationId: null }),
  openDeleteEvaluation: (id) => set({ isDeleteEvaluationOpen: true, deleteEvaluationId: id }),
  closeDeleteEvaluation: () => set({ isDeleteEvaluationOpen: false, deleteEvaluationId: null }),

}));