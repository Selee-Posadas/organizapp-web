import { useParams } from "react-router";
import { useState } from "react";
import { useSubjectsByCareer } from "@/university/hooks/useSubjects";

import { Button } from "@/components/ui/button";
import { Plus, BookOpen, Clock, Pencil } from "lucide-react";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { AddSubjectModal } from "@/university/components/career/AddSubjectModal";
import type { Subject } from "@/university/domain/entities/subject.entity";
import { CustomHeader } from "@/components/custom/CustomHeader";

export const CareerPlanPage = () => {
  const { careerId } = useParams<{ careerId: string }>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [subjectToEdit, setSubjectToEdit] = useState<Subject | null>(null);
  
  const { data: subjects = [], isLoading } = useSubjectsByCareer(careerId || "");

  const handleEditSubject = (subject: Subject) => {
    setSubjectToEdit(subject);
    setIsModalOpen(true);
  };
  const handleNewSubject = () => {
    setSubjectToEdit(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSubjectToEdit(null);
  };

  if (isLoading) return <CustomSpinner />;

  const subjectsByYear = subjects.reduce((acc, sub) => {
    const year = sub.yearLevel;
    if (!acc[year]) acc[year] = [];
    acc[year].push(sub);
    return acc;
  }, {} as Record<number, typeof subjects>);

  return (
    <div className="p-6 space-y-10 bg-(--color-bg) min-h-screen text-black">
      {/* <header className="flex justify-between items-end border-b-8 border-black pb-6 bg-(--accent-mint) p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transform rotate-1">
        <div>
          <h1 className="text-4xl font-black uppercase italic">Plan de Estudios</h1>
          <p className="text-xs font-bold opacity-70">Cargá las materias de tu tecnicatura.</p>
        </div>
        <Button 
          onClick={handleNewSubject}
          className="bg-black text-white border-4 border-white hover:bg-gray-900 font-black uppercase shadow-[4px_4px_0px_0px_rgba(255,255,255,0.5)] h-14 px-6"
        >
          <Plus className="mr-2" /> Agregar Materia
        </Button>
      </header> */}

      <CustomHeader 
        title="Plan de Estudios" 
        description={"Cargá las materias de tu tecnicatura."} 
        colorHeader="accent-quarter" 
        icon={<Plus size={24} />} 
        buttonAction={handleNewSubject}
        colorButton="accent-primary" 
      />

      <div className="space-y-12">
        {Object.entries(subjectsByYear).sort().map(([year, yearSubjects]) => (
          <section key={year} className="space-y-4">
            <h2 className="text-2xl font-black bg-black text-white inline-block px-4 py-1 uppercase italic shadow-[4px_4px_0px_0px_var(--accent-primary)]">
              {year}° Año
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {yearSubjects.map((subject) => (
                <div key={subject.id} className="border-4 border-black p-4 bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex justify-between items-center">
                  <div>
                    <p className="font-black uppercase text-lg leading-tight">{subject.name}</p>
                    <div className="flex gap-3 mt-1">
                      <span className="text-[10px] font-bold flex items-center gap-1 opacity-60">
                        <Clock size={12} /> {subject.semesterLabel}
                      </span>
                      <span className="text-[10px] font-bold flex items-center gap-1 opacity-60">
                        <BookOpen size={12} /> {subject.credits} Créditos
                      </span>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    onClick={() => handleEditSubject(subject)}
                    className="border-2 border-black h-10 w-10 p-0 hover:bg-(--accent-secondary)"
                  >
                    <Pencil size={18} />
                  </Button>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {careerId && (
        <AddSubjectModal 
          isOpen={isModalOpen} 
          onClose={handleCloseModal} 
          careerId={careerId}
          subjectToEdit={subjectToEdit}
        />
      )}
    </div>
  );
};