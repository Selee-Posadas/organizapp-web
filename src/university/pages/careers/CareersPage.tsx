import { useState } from "react";
import { useCareers } from "@/university/hooks/useCareers";
import { Plus } from "lucide-react";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { NewCareerModal } from "@/university/components/career/NewCareerModal";
import { CustomHeader } from "@/components/custom/CustomHeader";
import type { Career } from "@/university/domain/entities/career.entity";
import { CareerCard } from "./CareerCard";

export const CareersPage = () => {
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
    <div className="p-6 space-y-10 bg-[var(--color-bg)] min-h-screen text-black">
      <CustomHeader
        title="Carreras"
        description="Administrá tus frentes de estudio"
        colorHeader="accent-secondary"
        icon={<Plus size={32} />}
        buttonAction={handleOpenNewModal}
        colorButton="accent-primary"
        sizeButton={16}
      />

      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {careers.map((career: Career) => (
          <CareerCard
            key={career.id}
            career={career}
            onEdit={handleOpenEditModal}
          />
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