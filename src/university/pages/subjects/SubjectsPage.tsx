import { useState } from "react";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { useEnrollments } from "@/university/hooks/useEnrollments";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { UniversityFilterPills } from "@/university/components/UniversityFilterPilss";
import { YearTabs } from "@/university/components/subject/YearTabs";
import { SubjectCard } from "@/university/components/subject/SubjectCard";
import { NewEnrollmentModal } from "./NewEnrollmentModal";
import { EditEnrollmentModal } from "./EditEnrollmentModal";
import { DeleteEnrollmentModal } from "./DeleteEnrollmentModal";

export const SubjectsPage = () => {
  const { 
    openNewEnrollment, 
    openEditEnrollment, 
    selectedCareerId, 
    setSelectedCareerId 
  } = useUniversityStore();

  const [selectedYear, setSelectedYear] = useState(1);
  
  const { data: enrollments = [], isLoading } = useEnrollments({ withDetails: true });

  if (isLoading) return <CustomSpinner />;


  const careers = Array.from(new Set(enrollments.map(e => e.careerName))).filter(Boolean);
  
  const careerOptions = [
    { id: "all", label: "Todo", count: enrollments.length },
    ...careers.map(c => ({ 
      id: c!, 
      label: c!, 
      count: enrollments.filter(e => e.careerName === c).length 
    }))
  ];


  const currentEnrollments = (selectedCareerId === "all" || !selectedCareerId) 
    ? enrollments 
    : enrollments.filter(e => e.careerName === selectedCareerId);

  const yearsAvailable = Array.from(new Set(currentEnrollments.map(e => e.academicYear))).sort((a,b) => a - b);

  const filteredSubjects = currentEnrollments.filter(e => e.academicYear === selectedYear);

  return (
    <div className="p-6 space-y-8 bg-(--color-bg) text-(--color-text) min-h-screen transition-colors duration-300">
      
      {/* Header Neobrutalista */}
      <header className="flex flex-col md:flex-row justify-between items-start gap-4 border-b-8 border-black pb-6 bg-(--accent-primary) p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-black transform -rotate-1">
        <div className="space-y-1">
          <h1 className="text-5xl font-black uppercase tracking-tighter leading-none border-b-4 border-black inline-block">
            MIS MATERIAS
          </h1>
          <p className="text-xs font-bold uppercase opacity-70 italic">
            Gestioná tu progreso académico sin vueltas.
          </p>
        </div>
        
        <Button 
          onClick={openNewEnrollment}
          className="bg-(--accent-mint) border-4 border-black rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all font-black uppercase text-black"
        >
          <Plus className="mr-2 h-5 w-5" /> Nueva Inscripción
        </Button>
      </header>

      <section className="space-y-4">
         <h2 className="text-xs font-black uppercase opacity-60">Filtrar por Carrera / Curso</h2>
         <UniversityFilterPills 
            options={careerOptions} 
            selectedId={selectedCareerId || "all"} 
            onSelect={(id) => { 
              setSelectedCareerId(id); 
              setSelectedYear(1); 
            }} 
         />
      </section>

      <YearTabs 
        years={yearsAvailable.length > 0 ? yearsAvailable : [1]} 
        selectedYear={selectedYear} 
        onSelect={setSelectedYear} 
        className="mt-8" 
      />

      <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4 pb-20">
        {filteredSubjects.map((enroll) => (
          <SubjectCard 
            key={enroll.id} 
            enrollment={enroll} 
            onClick={() => openEditEnrollment(enroll.id)}
          />
        ))}

        {filteredSubjects.length === 0 && (
          <div className="col-span-full border-4 border-black border-dashed p-12 text-center bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-black">
            <p className="text-xl font-black uppercase opacity-40">
              No hay materias registradas para este filtro.
            </p>
            <Button 
              variant="link" 
              onClick={openNewEnrollment}
              className="mt-4 font-black uppercase text-(--accent-primary) underline"
            >
              ¡Inscribite a una ahora!
            </Button>
          </div>
        )}
      </main>

      <NewEnrollmentModal />
      <EditEnrollmentModal />
      <DeleteEnrollmentModal />
    </div>
  );
};