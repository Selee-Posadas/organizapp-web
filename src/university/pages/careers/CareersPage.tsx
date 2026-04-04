import { useState } from "react";
import { useCareers } from "@/university/hooks/useCareers";
import { Button } from "@/components/ui/button";
import { Plus, GraduationCap, Trash2, Pencil } from "lucide-react";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { NewCareerModal } from "@/university/components/career/NewCareerModal";
import type { Career } from "@/university/domain/entities/career.entity";
import { useNavigate } from "react-router";

export const CareersPage = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [careerToEdit, setCareerToEdit] = useState<Career | null>(null);
  const { data: careers = [], isLoading } = useCareers();

  const handleOpenEditModal = (career: Career) => {
    setCareerToEdit(career);
    setIsModalOpen(true);
  };

  const handleOpenNewModal = () => {
    setCareerToEdit(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCareerToEdit(null);
  };

  if (isLoading) return <CustomSpinner />;

  return (
    <div className="p-6 space-y-10 bg-(--color-bg) min-h-screen text-black">
      <header className="flex justify-between items-center border-b-8 border-black pb-8 transform -rotate-1 bg-(--accent-secondary) p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div>
          <h1 className="text-6xl font-black uppercase italic tracking-tighter leading-none">
            Carreras
          </h1>
          <p className="text-sm font-bold uppercase mt-2 italic opacity-80">
            Administrá tus frentes de estudio
          </p>
        </div>
        <Button
          onClick={handleOpenNewModal}
          className="bg-(--accent-mint) border-4 border-black rounded-none shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all h-16 w-16"
        >
          <Plus size={32} />
        </Button>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {careers.map((career: Career) => (
          <div
            key={career.id}
            className="group relative border-4 border-black p-6 bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-2 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all"
          >
            <div className="flex items-start justify-between">
              <div className="p-3 bg-(--accent-primary) border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <GraduationCap size={24} />
              </div>
              <Button
                variant="ghost"
                onClick={() => handleOpenEditModal(career)}
                className="text-black hover:bg-(--accent-secondary) border-2 border-black h-12 w-12"
              >
                <Pencil size={20} />
              </Button>
              <Button
                onClick={() =>
                  navigate(`/university/careers/${career.id}/plan`)
                }
                className="flex-1 bg-(--accent-primary) border-4 border-black font-black uppercase text-xs h-10 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all"
              >
                Ver Plan
              </Button>
              <Button
                variant="ghost"
                className="text-red-500 hover:bg-red-50 p-1"
              >
                <Trash2 size={18} />
              </Button>
            </div>

            <h3 className="mt-6 text-2xl font-black uppercase leading-tight">
              {career.name}
            </h3>

            <div className="mt-4 flex gap-2">
              <span className="text-[10px] font-bold bg-black text-white px-2 py-1 uppercase">
                Activa
              </span>
            </div>
          </div>
        ))}
      </main>

      <NewCareerModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        careerToEdit={careerToEdit}
      />
    </div>
  );
};
