import React from "react";
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useGoalStore } from "../store/useGoalStore";
import { useGoalById, useUpdateGoalStatus } from "../hooks/useGoals";
import { Target, Calendar, CheckSquare, Plus, CheckCircle2, Circle, AlertCircle, Edit3, Trash2 } from "lucide-react";
import CustomSpinner from "@/components/custom/CustomSpinner";
import type { GoalStatus } from "../domain/entities/goal.entity";
import { useQueryClient } from "@tanstack/react-query";

import { useTaskStore } from "@/tasks/store/useTaskStore";
import { toggleTaskStatusAction } from "@/tasks/actions/toggle-task-status.action";
import { CustomBadge } from "@/components/custom/CustomBagdge";


export const GoalDetailSheet: React.FC = () => {
    const { selectedGoalId, setSelectedGoalId, openEditGoal, openDeleteGoal } = useGoalStore();
    const { data: goal, isLoading } = useGoalById(selectedGoalId || "");
    const updateStatusMutation = useUpdateGoalStatus();
    const queryClient = useQueryClient();
    const { openNewTask } = useTaskStore();

    if (!selectedGoalId) return null;

    const handleClose = () => {
        setSelectedGoalId(null);
    };

    const handleStatusChange = async (newStatus: GoalStatus) => {
        if (!goal) return;
        await updateStatusMutation.mutateAsync({ id: goal.id, status: newStatus });
    };

    const handleToggleTask = async (taskId: string, currentStatus: string) => {
        await toggleTaskStatusAction(taskId, currentStatus);
        queryClient.invalidateQueries({ queryKey: ["goal", goal?.id] });
    };

    const progress = goal ? goal.getGoalProgress() : 0;
    const isAchieved = goal?.status === "ACHIEVED" || goal?.status === "COMPLETED";

    return (
        <Sheet open={Boolean(selectedGoalId)} onOpenChange={handleClose}>
            {/* AGREGAMOS p-6, flex y flex-col PARA QUE RESPIRE Y SE ORDENE */}
            <SheetContent className="bg-[var(--color-bg)] border-l-4 border-black p-0 flex flex-col h-full overflow-y-auto w-full sm:max-w-md">
                {isLoading || !goal ? (
                    <div className="py-20 flex justify-center m-auto">
                        <CustomSpinner />
                    </div>
                ) : (
                    <>
                        <SheetHeader className="text-left space-y-3 border-b-4 border-black pb-4 shrink-0">
                            <div className="flex items-center justify-between gap-2">
                                <span className="bg-amber-200 border-2 border-black text-[10px] font-black uppercase px-2 py-0.5 text-black shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] inline-block">
                                    Meta {goal.getGoalType()}
                                </span>
                            </div>

                            <SheetTitle className="text-2xl font-black uppercase text-black leading-tight pr-4">
                                {goal.title}
                            </SheetTitle>

                            {goal.description && (
                                <p className="text-xs font-bold text-gray-600">{goal.description}</p>
                            )}

                            <div className="flex items-center justify-between pt-2">
                                <div className="flex items-center gap-2 text-xs font-black text-black">
                                    <CustomBadge 
                                        bgColor="ACCENT_QUARTER" 
                                        label={`Límite: ${goal.targetDate ? goal.getGoalTargetDate() : "Sin fecha"}`} 
                                        icon={<Calendar className="w-4 h-4" />} 
                                        className="text-[10px] flex items-center gap-2" 
                                    />
                                </div>

                                <select
                                    value={goal.status}
                                    onChange={(e) => handleStatusChange(e.target.value as GoalStatus)}
                                    className="bg-white border-2 border-black text-xs font-black uppercase px-2 py-1 outline-none cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                                >
                                    <option value="IN_PROGRESS">En Progreso</option>
                                    <option value="ACHIEVED">Lograda 🎉</option>
                                    <option value="CANCELLED">Cancelada</option>
                                </select>
                            </div>
                        </SheetHeader>

                        {/* CONTENEDOR PRINCIPAL QUE OCUPA EL ESPACIO DISPONIBLE */}
                        <div className="flex-1 space-y-6 m-4">
                            
                            {/* PROGRESS */}
                            <div className="border-4 border-black p-4 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-black uppercase text-black flex items-center gap-1.5">
                                        <Target className="w-4 h-4 text-black" /> Progreso General
                                    </span>
                                    <span className="text-lg font-black text-black">{progress}%</span>
                                </div>
                                <div className="w-full h-5 bg-gray-200 border-3 border-black overflow-hidden relative">
                                    <div
                                        className={`h-full border-r-2 border-black transition-all duration-500 ${isAchieved ? "bg-emerald-400" : "bg-[var(--accent-mint)]"}`}
                                        style={{ width: `${progress}%` }}
                                    />
                                </div>
                            </div>

                            {/* TASKS */}
                            <div className="border-4 border-black p-4 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4">
                                <div className="flex items-center justify-between border-b-2 border-black pb-2">
                                    <div className="flex items-center gap-2">
                                        <CheckSquare className="w-4 h-4 text-black" />
                                        <h4 className="font-black text-xs uppercase text-black">
                                            Tareas ({goal.tasks.length})
                                        </h4>
                                    </div>

                                    <button
                                        className="bg-[var(--accent-mint)] border-2 border-black shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all p-1 cursor-pointer"
                                        title="Agregar tarea a esta meta"
                                        onClick={() => openNewTask(goal.id)}
                                    >
                                        <Plus className="w-4 h-4 text-black stroke-[3]" />
                                    </button>
                                </div>

                                {goal.tasks.length === 0 ? (
                                    <div className="text-center py-4 space-y-1">
                                        <AlertCircle className="w-6 h-6 text-gray-400 mx-auto" />
                                        <p className="text-xs font-bold text-gray-500">Sin tareas vinculadas.</p>
                                    </div>
                                ) : (
                                    <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                                        {goal.tasks.map((task) => {
                                            const isTaskCompleted = task.status === "COMPLETED";
                                            return (
                                                <div
                                                    key={task.id}
                                                    className={`flex items-center justify-between p-2.5 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all ${isTaskCompleted ? "bg-emerald-100/70 opacity-80" : "bg-white"}`}
                                                >
                                                    <div className="flex items-center gap-2.5 min-w-0 pr-2">
                                                        <button
                                                            type="button"
                                                            className="shrink-0 cursor-pointer hover:scale-110 transition-transform"
                                                            onClick={() => handleToggleTask(task.id, task.status)}
                                                        >
                                                            {isTaskCompleted ? (
                                                                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                                                            ) : (
                                                                <Circle className="w-4 h-4 text-black hover:text-[var(--accent-mint)]" />
                                                            )}
                                                        </button>
                                                        <span className={`text-xs font-bold text-black truncate ${isTaskCompleted ? "line-through text-gray-500" : ""}`}>
                                                            {task.title}
                                                        </span>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>

                        
                        <SheetFooter className="flex !justify-between gap-2 shrink-0 border-t-4 border-black">
                            <button
                                onClick={() => openEditGoal(goal.id)}
                                className="w-1/2 flex items-center justify-center gap-2 px-3 py-2 bg-amber-300 border-2 border-black hover:bg-amber-400 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer font-black text-xs uppercase"
                            >
                                <Edit3 className=" text-black" />
                                Editar Meta
                            </button>
                            <button
                                onClick={() => {
                                    handleClose();
                                    openDeleteGoal(goal.id);
                                }}
                                className="w-1/2 flex items-center justify-center gap-2 px-3 py-2 bg-red-200 border-2 border-black hover:bg-red-300 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer font-black text-xs uppercase"
                            >
                                <Trash2 className=" text-black" />
                                Eliminar
                            </button>
                        </SheetFooter>
                    </>
                )}
            </SheetContent>
        </Sheet>
    );
};