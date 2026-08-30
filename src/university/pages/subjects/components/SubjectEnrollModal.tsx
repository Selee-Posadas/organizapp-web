import React, { useState, useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { CustomModal } from "@/components/custom/CustomModal";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { CheckSquare, Clock, Edit3, Plus, Trash2, X } from "lucide-react";

import type { EnrollmentStatus } from "@/university/domain/entities/enrollment.entity";
import type { CareerResponse } from "@/university/infrastructure/interfaces/career-response.interface";
import { useCareers } from "@/university/hooks/useCareers";
import { useEnrollment } from "@/university/hooks/useEnrollment";
import { useEnrollmentById } from "@/university/hooks/useEnrollmentById";
import {
  useScheduleMutation,
  useDeleteScheduleMutation,
} from "@/university/hooks/useSchedules";
import { useSubjectsByCareer } from "@/university/hooks/useSubjects";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import type {
  Schedule,
  ScheduleType,
} from "@/university/domain/entities/schedule.entity";

const DAYS_OF_WEEK = [
  { value: 1, label: "Lunes" },
  { value: 2, label: "Martes" },
  { value: 3, label: "Miércoles" },
  { value: 4, label: "Jueves" },
  { value: 5, label: "Viernes" },
  { value: 6, label: "Sábado" },
  { value: 7, label: "Domingo" },
];

const ENROLLMENT_STATUS = [
  { value: "ENROLLED", label: "Inscripto" },
  { value: "STUDYING", label: "Cursando" },
  { value: "REGULAR", label: "Regular" },
  { value: "APPROVED", label: "Aprobada" },
  { value: "PROMOTED", label: "Promocionada" },
  { value: "FAILED", label: "Libre / Recursa" },
];

export interface SubjectEnrollFormData {
  academicYear: number;
  status: EnrollmentStatus;
  finalGrade?: number;
  // colorTag?: string;
  subjectId?: string;
  regularMinGrade?: number;
  promotionMinGrade?: number;
  passingConditions?: string;
}

export const SubjectEnrollModal: React.FC = () => {
  const {
    isEditEnrollmentOpen,
    closeEditEnrollment,
    editingEnrollmentId,
    isNewEnrollmentOpen,
    closeNewEnrollment,
    selectedCareerId,
    setSelectedCareerId,
  } = useUniversityStore();

  const isOpen = isEditEnrollmentOpen || isNewEnrollmentOpen;
  const isEditing = Boolean(isEditEnrollmentOpen && editingEnrollmentId);

  const { data: careers = [] } = useCareers();
  const { data: subjects = [] } = useSubjectsByCareer(selectedCareerId || "");
  const { data: enrollment, isLoading } = useEnrollmentById(
    editingEnrollmentId || "",
  );

  const { enrollmentMutation } = useEnrollment(editingEnrollmentId || "");
  const scheduleMutation = useScheduleMutation();
  const deleteScheduleMutation = useDeleteScheduleMutation();

  const [editingScheduleId, setEditingScheduleId] = useState<string | null>(
    null,
  );

  const [newSchedule, setNewSchedule] = useState({
    dayOfWeek: 1,
    startTime: "18:00",
    endTime: "20:00",
    type: "THEORY" as ScheduleType,
    location: "",
  });

  const { register, handleSubmit, reset, control } =
    useForm<SubjectEnrollFormData>({
      defaultValues: {
        academicYear: new Date().getFullYear(),
        status: "ENROLLED",
        // colorTag: "#FFCDD2"
      },
    });

  useEffect(() => {
    if (isEditing && enrollment) {
      reset({
        academicYear: enrollment.academicYear,
        status: enrollment.status,
        finalGrade: enrollment.finalGrade ?? undefined,
        // colorTag: enrollment.colorTag || "#FFE082",
        subjectId: enrollment.subjectId,
        regularMinGrade: enrollment.regularMinGrade ?? undefined,
        promotionMinGrade: enrollment.promotionMinGrade ?? undefined,
        passingConditions: enrollment.passingConditions ?? "",
      });
    } else if (!isEditing) {
      reset({
        academicYear: new Date().getFullYear(),
        status: "ENROLLED",
        // colorTag: "#FFCDD2",
        subjectId: "",
        regularMinGrade: undefined,
        promotionMinGrade: undefined,
        passingConditions: "",
      });
    }
  }, [isEditing, enrollment, reset]);

  // const selectedColor = useWatch({ control, name: "colorTag" });
  const selectedStatus = useWatch({ control, name: "status" });
  const requiresGrade =
    selectedStatus === "APPROVED" || selectedStatus === "PROMOTED";

  const handleClose = () => {
    if (isEditing) closeEditEnrollment();
    else closeNewEnrollment();
    setEditingScheduleId(null);
    reset();
  };

  const handleFormSubmit = async (data: SubjectEnrollFormData) => {
    try {
      const payload = {
        academicYear: data.academicYear,
        status: data.status,
        finalGrade: data.finalGrade,
        // colorTag: data.colorTag,
        subjectId: data.subjectId,
        regularMinGrade: data.regularMinGrade,
        promotionMinGrade: data.promotionMinGrade,
        passingConditions: data.passingConditions,
      };

      if (isEditing && editingEnrollmentId) {
        await enrollmentMutation.mutateAsync({
          id: editingEnrollmentId,
          ...payload,
        });
        toast.success("Inscripción actualizada correctamente");
      } else {
        await enrollmentMutation.mutateAsync({
          id: undefined,
          ...payload,
        });
        toast.success("¡Te has inscripto con éxito!");
      }
      handleClose();
    } catch (error) {
      console.error("Error al guardar la inscripción:", error);
    }
  };

  const handleSaveSchedule = async () => {
    if (!editingEnrollmentId) return;
    await scheduleMutation.mutateAsync({
      id: editingScheduleId || undefined,
      enrollmentId: editingEnrollmentId,
      ...newSchedule,
    });
    setNewSchedule((prev) => ({ ...prev, location: "" }));
    setEditingScheduleId(null);
  };

  const handleEditScheduleClick = (sch: Schedule) => {
    setEditingScheduleId(sch.id);
    setNewSchedule({
      dayOfWeek: sch.dayOfWeek,
      startTime: sch.startTime,
      endTime: sch.endTime,
      type: sch.type,
      location: sch.location || "",
    });
  };

  const handleCancelEditSchedule = () => {
    setEditingScheduleId(null);
    setNewSchedule({
      dayOfWeek: 1,
      startTime: "18:00",
      endTime: "20:00",
      type: "THEORY",
      location: "",
    });
  };

  const handleDeleteSchedule = async (scheduleId: string) => {
    try {
      await deleteScheduleMutation.mutateAsync(scheduleId);
      toast.success("Horario eliminado correctamente");
    } catch (error) {
      console.error("Error al eliminar el horario:", error);
    }
  };

  if (!isOpen) return null;

  const isSubmitting =
    enrollmentMutation.isPending || scheduleMutation.isPending;

  return (
    <CustomModal
      isOpen={isOpen}
      onClose={handleClose}
      title={
        isEditing ? `Editando: ${enrollment?.subjectName}` : "Nueva Inscripción"
      }
      onSubmit={handleSubmit(handleFormSubmit)}
      actions={
        <>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 bg-[var(--accent-mint)] border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer"
          >
            {isSubmitting
              ? "Guardando..."
              : isEditing
                ? "Guardar Cambios"
                : "Crear Inscripción"}
          </Button>
          <Button
            type="button"
            onClick={handleClose}
            className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer"
          >
            Cancelar
          </Button>
        </>
      }
    >
      {isLoading && isEditing && !enrollment ? (
        <div className="flex justify-center py-10">
          <CustomSpinner />
        </div>
      ) : (
        <div className="space-y-6">
          {!isEditing && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label
                  htmlFor="career-select"
                  className="text-[10px] font-black uppercase text-black"
                >
                  1. Carrera
                </label>
                <select
                  id="career-select"
                  value={selectedCareerId || ""}
                  onChange={(e) => setSelectedCareerId(e.target.value)}
                  className="w-full border-4 border-black p-3 font-bold bg-[var(--accent-secondary)] text-black outline-none"
                >
                  <option value="">-- Seleccionar --</option>
                  {careers.map((c: CareerResponse) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="subject-select"
                  className="text-[10px] font-black uppercase text-black"
                >
                  2. Materia
                </label>
                <select
                  id="subject-select"
                  {...register("subjectId", { required: true })}
                  disabled={!selectedCareerId}
                  className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none disabled:opacity-50"
                >
                  <option value="">-- Elegir Materia --</option>
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.yearLevel}° Año)
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label
                htmlFor="academic-year-input"
                className="text-[10px] font-black uppercase text-black"
              >
                Ciclo Lectivo
              </label>
              <input
                type="number"
                id="academic-year-input"
                {...register("academicYear", {
                  valueAsNumber: true,
                  min: 2000,
                })}
                className="w-full border-2 border-black p-1.5 font-bold text-black outline-none focus:bg-[var(--accent-secondary)] text-sm"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="status-select"
                className="text-[10px] font-black uppercase text-black"
              >
                Estado
              </label>
              <select
                id="status-select"
                {...register("status")}
                className="w-full border-2 border-black p-1.5 font-bold bg-white text-black outline-none focus:bg-[var(--accent-secondary)]"
              >
                {ENROLLMENT_STATUS.map((statusKey) => (
                  <option key={statusKey.value} value={statusKey.value}>
                    {statusKey.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {requiresGrade && (
            <div className="space-y-1 animate-in fade-in zoom-in duration-200">
              <label
                htmlFor="enrollment-final-grade-input"
                className="text-[10px] font-black uppercase text-black"
              >
                Nota Final
              </label>
              <input
                id="enrollment-final-grade-input"
                type="number"
                step="1"
                max="10"
                min="0"
                {...register("finalGrade", { valueAsNumber: true })}
                className="w-full border-2 border-black p-1.5 font-black text-xl text-center outline-none bg-emerald-100 focus:bg-emerald-200"
                placeholder="Ej: 8"
              />
            </div>
          )}

          {/* <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-black block">Color Representativo</label>
                        <div className="flex flex-wrap gap-2 pt-1">
                            {COLOR_PRESETS.map((hex) => (
                                <button
                                    key={hex}
                                    type="button"
                                    onClick={() => setValue("colorTag", hex)}
                                    className={`w-7 h-7 border-2 border-black shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer ${selectedColor === hex ? "scale-110 ring-2 ring-black font-black" : "hover:scale-105"}`}
                                    style={{ backgroundColor: hex }}
                                />
                            ))}
                        </div>
                    </div> */}

          {isEditing && (
            <>
              <div className="space-y-2">
                <h4 className="font-black uppercase text-xs flex items-center gap-2">
                  <CheckSquare className="w-4 h-4" /> Condiciones de Aprobación
                </h4>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-black">
                      Nota p/ Regularizar
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      max="10"
                      min="0"
                      {...register("regularMinGrade", { valueAsNumber: true })}
                      className="w-full border-2 border-black p-1.5 font-bold bg-yellow-100 text-black outline-none focus:bg-yellow-200"
                      placeholder="Ej: 4"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-black">
                      Nota p/ Promocionar
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      max="10"
                      min="0"
                      {...register("promotionMinGrade", {
                        valueAsNumber: true,
                      })}
                      className="w-full border-2 border-black p-1.5 font-bold bg-emerald-100 text-black outline-none focus:bg-emerald-200"
                      placeholder="Ej: 7"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-black">
                    Requisitos Extra (Opcional)
                  </label>
                  <input
                    type="text"
                    {...register("passingConditions")}
                    className="w-full border-2 border-black p-1.5 font-bold bg-white text-black outline-none focus:bg-[var(--accent-secondary)] text-sm"
                    placeholder="Ej: Aprobar 100% de los TPs"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-black uppercase text-xs flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Horarios de Cursada
                </h4>

                <div className="space-y-2">
                  {enrollment?.schedules?.map((sch) => (
                    <div
                      key={sch.id}
                      className="flex items-center justify-between p-1.5 bg-gray-100 border-2 border-black"
                    >
                      <div className="text-xs font-bold uppercase flex items-center flex-wrap gap-1">
                        <span className="mr-2">
                          {
                            DAYS_OF_WEEK.find((d) => d.value === sch.dayOfWeek)
                              ?.label
                          }
                        </span>
                        <span className="text-gray-600">
                          {sch.startTime} - {sch.endTime}
                        </span>
                        <span className="ml-2 px-1.5 py-0.5 border border-black bg-white text-[9px]">
                          {sch.type === "THEORY" ? "TEO" : "PRA"}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleEditScheduleClick(sch)}
                          className="p-1 bg-yellow-200 border-2 border-black hover:bg-yellow-400 cursor-pointer transition-colors"
                          title="Editar horario"
                        >
                          <Edit3 className="w-3 h-3 text-yellow-950" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSchedule(sch.id)}
                          className="p-1 bg-red-200 border-2 border-black hover:bg-red-400 cursor-pointer transition-colors"
                          title="Eliminar horario"
                        >
                          <Trash2 className="w-3 h-3 text-red-950" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  className={`p-1.5 border-3 border-black space-y-2 ${editingScheduleId ? "bg-yellow-50" : "bg-amber-50"}`}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-black uppercase text-gray-500">
                      {editingScheduleId
                        ? "Editando bloque seleccionado"
                        : "Añadir nuevo bloque"}
                    </p>
                    {editingScheduleId && (
                      <button
                        type="button"
                        onClick={handleCancelEditSchedule}
                        className="text-[9px] font-black uppercase text-red-600 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <X className="w-3 h-3" /> Cancelar
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <select
                      value={newSchedule.dayOfWeek}
                      onChange={(e) =>
                        setNewSchedule({
                          ...newSchedule,
                          dayOfWeek: Number(e.target.value),
                        })
                      }
                      className="col-span-1 border-2 border-black p-1 text-xs font-bold bg-white cursor-pointer"
                    >
                      {DAYS_OF_WEEK.map((day) => (
                        <option key={day.value} value={day.value}>
                          {day.label}
                        </option>
                      ))}
                    </select>
                    <input
                      type="time"
                      value={newSchedule.startTime}
                      onChange={(e) =>
                        setNewSchedule({
                          ...newSchedule,
                          startTime: e.target.value,
                        })
                      }
                      className="col-span-1 border-2 border-black p-1 text-xs font-bold bg-white"
                    />
                    <input
                      type="time"
                      value={newSchedule.endTime}
                      onChange={(e) =>
                        setNewSchedule({
                          ...newSchedule,
                          endTime: e.target.value,
                        })
                      }
                      className="col-span-1 border-2 border-black p-1 text-xs font-bold bg-white"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2 items-center">
                    <select
                      value={newSchedule.type}
                      onChange={(e) =>
                        setNewSchedule({
                          ...newSchedule,
                          type: e.target.value as ScheduleType,
                        })
                      }
                      className="col-span-1 border-2 border-black p-1 text-xs font-bold bg-white cursor-pointer"
                    >
                      <option value="THEORY">Teoría</option>
                      <option value="PRACTICE">Práctica</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Aula (Opc)"
                      value={newSchedule.location}
                      onChange={(e) =>
                        setNewSchedule({
                          ...newSchedule,
                          location: e.target.value,
                        })
                      }
                      className="col-span-1 border-2 border-black p-1 text-xs font-bold bg-white"
                    />
                    <Button
                      type="button"
                      onClick={handleSaveSchedule}
                      disabled={scheduleMutation.isPending}
                      className={`col-span-1 h-full py-1 text-xs border-2 border-black font-black uppercase text-black rounded-none shadow-none transition-all cursor-pointer ${editingScheduleId ? "bg-yellow-300 hover:bg-yellow-400" : "bg-[var(--accent-secondary)] hover:bg-amber-300"}`}
                    >
                      {editingScheduleId ? (
                        "Actualizar"
                      ) : (
                        <>
                          <Plus className="w-3 h-3 mr-1" /> Añadir
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </CustomModal>
  );
};
