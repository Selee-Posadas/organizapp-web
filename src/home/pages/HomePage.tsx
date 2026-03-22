import { useState } from "react";
import { PlusCircle, Target, GraduationCap, CheckCircle } from "lucide-react";

import { useAuthStore } from "@/auth/store/auth.store";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BrutalInput } from "@/components/custom/BrutalInput";

const MOCK_TASKS = [
  "Revisar TP de Programación",
  "Comprar cartulina",
  "Mandar email a Prof. Pérez"
];

const MOCK_HABITS = [
  "Tomar Agua", 
  "Estudiar 1h", 
  "Hacer Ejercicio", 
  "Agradecer"
];

export const HomePage = () => {
  const { user } = useAuthStore();
  const [quickTask, setQuickTask] = useState("");


  const hoyRaw = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' } as const;
  const hoyString = hoyRaw.toLocaleDateString('es-ES', options);
  

  const hoyCapitalizado = hoyString.charAt(0).toUpperCase() + hoyString.slice(1);

  return (
    <div className="space-y-8">

      <header className="p-6 bg-surface border-3 border-brutal-border rounded-brutal shadow-brutal flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-heading text-4xl uppercase tracking-tighter text-brutal-text">
            ¡Hola, {user?.name || "Estudiante"}! 👋
          </h1>
          <p className="font-technical text-gray-600 mt-1 uppercase tracking-wide text-xs">
            {hoyCapitalizado}
          </p>
        </div>
        <Button variant="quarter" size="default" className="w-full sm:w-auto h-11">
          <Target className="mr-2" size={18} />
          Ver Objetivos de Hoy
        </Button>
      </header>


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        

        <Card className="col-span-1 md:col-span-2 bg-accent-tertiary shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none transition-all">
          <CardHeader className="flex flex-row items-center gap-2 pb-2">
            <PlusCircle className="text-brutal-text" size={24} />
            <CardTitle className="text-2xl mt-0.5">Captura Rápida</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pb-6">
            <BrutalInput 
              placeholder="Ej: Comprar café, Estudiar para TP..." 
              value={quickTask}
              onChange={(e) => setQuickTask(e.target.value)}
              inputClassName="h-11"
            />
            <div className="grid grid-cols-2 gap-2">
              <Button size="sm" variant="secondary" className="font-technical">Add a Tarea</Button>
              <Button size="sm" variant="default" className="font-technical">Add a Nota</Button>
            </div>
          </CardContent>
        </Card>

        {/* WIDGET: TAREAS */}
        <Card className="shadow-brutal bg-background">
          <CardHeader className="bg-accent-primary border-b-3 border-brutal-border pb-2 rounded-t-[13px]"> {/* Header Color */}
            <CardTitle className="text-xl">Tareas Importantes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-5">
            {MOCK_TASKS.map(task => (
              <div key={task} className="flex items-center gap-2.5 p-3 bg-surface border-2 border-brutal-border rounded-brutal shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-surface-hover">
                <CheckCircle size={16} className="text-gray-400 shrink-0" />
                <span className="font-body text-sm truncate text-brutal-text">{task}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* WIDGET: UNIVERSIDAD */}
        <Card className="shadow-brutal bg-background">
          <CardHeader className="bg-accent-quarter border-b-3 border-brutal-border pb-2 rounded-t-[13px]">
            <CardTitle className="text-xl">Próxima Entrega</CardTitle>
          </CardHeader>
          <CardContent className="pt-5 text-center flex flex-col items-center justify-center">
             <GraduationCap size={40} className="text-accent-danger mb-2 p-2 bg-surface rounded-full border-2 border-brutal-border" />
             <p className="font-heading uppercase text-lg text-accent-danger">05 / Mayo</p>
             <p className="font-body text-xs text-muted-foreground uppercase">Base de Datos - TP Final</p>
          </CardContent>
        </Card>

         {/* WIDGET: FINANZAS */}
        <Card className="shadow-brutal bg-background lg:col-span-2">
          <CardHeader className="bg-accent-secondary border-b-3 border-brutal-border pb-2 rounded-t-[13px]">
            <CardTitle className="text-xl">Gastos Recientes</CardTitle>
          </CardHeader>
          <CardContent className="pt-5 space-y-2">
             <div className="flex justify-between items-center p-2.5 bg-surface border-2 border-brutal-border rounded-brutal">
                <span className="font-body text-sm text-brutal-text">Café con Leche</span>
                <span className="font-technical text-sm text-accent-danger">-$1.500</span>
             </div>
             <div className="flex justify-between items-center p-2.5 bg-surface border-2 border-brutal-border rounded-brutal">
                <span className="font-body text-sm text-brutal-text">Fotocopias (Progra)</span>
                <span className="font-technical text-sm text-accent-danger">-$800</span>
             </div>
          </CardContent>
        </Card>

         {/* WIDGET: BIENESTAR */}
        <Card className="shadow-brutal bg-background lg:col-span-2">
          <CardHeader className="bg-accent-danger/70 border-b-3 border-brutal-border pb-2 rounded-t-[13px]">
            <CardTitle className="text-xl">Hábitos de Hoy</CardTitle>
          </CardHeader>
          <CardContent className="pt-5 grid grid-cols-2 gap-3">
             {MOCK_HABITS.map(habit => (
               <div key={habit} className="flex items-center gap-2 p-2.5 bg-surface border-2 border-brutal-border rounded-brutal shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-accent-tertiary">
                   <CheckCircle size={16} className="text-gray-400" />
                   <span className="font-heading uppercase text-xs truncate text-brutal-text">{habit}</span>
               </div>
             ))}
          </CardContent>
        </Card>

      </div>
    </div>
  );
};