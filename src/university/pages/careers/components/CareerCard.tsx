import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, Pencil, Trash2 } from "lucide-react";
import type { Career } from "@/university/domain/entities/career.entity";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { CustomBadge } from "@/components/custom/CustomBagdge";

interface Props {
  career: Career;
  onEdit: (career: Career) => void;
  onDelete?: (careerId: string) => void;
  onClick?: (career: Career) => void;
}

export const CareerCard = ({ career, onEdit, onDelete }: Props) => {
  const openDetailCareer = useUniversityStore((state) => state.openDetailCareer);

  const handleCardClick = () => {
    openDetailCareer(career.id);
  }

  return (
    <Card
      className="group relative min-w-[280px] sm:min-w-[320px] border-4 border-black p-6 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all flex flex-col justify-between rounded-none"
      onClick={handleCardClick}
    >
      <CardHeader>
        <div className="flex items-center justify-end">
          <div className="flex items-center gap-2">
            <Button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(career)
              }}
              className="bg-[var(--accent-tertiary)] border-2 border-black p-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:-translate-y-1 rounded-none"
              title="Editar carrera"
            >
              <Pencil size={12} />
            </Button>

            {onDelete && (
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(career.id)
                }}
                className="bg-[var(--accent-fourteenth)] border-2 border-black p-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:-translate-y-1 rounded-none"
                title="Eliminar carrera"
                size="sm"
              >
                <Trash2 size={12} />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0 m-0 pt-2 flex items-start gap-4">
        
        <div className="shrink-0 flex items-center justify-center w-16 h-16 bg-[var(--accent-primary)] border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
          <GraduationCap size={28} className="text-black" />
        </div>

        <div className="flex-1 flex flex-col gap-2">
          <h3 className="text-xl sm:text-2xl font-black uppercase leading-tight text-black break-words">
            {career.name}
          </h3>
          
          <div className="flex gap-2 flex-wrap">
            <CustomBadge bgColor="ACCENT_NINTH" label={career.type} className="text-[9px]" />
            <CustomBadge bgColor="ACCENT_SIXTH" label={career.institution || "Sin institucion"} className="text-[9px] line-clamp-1 max-w-[160px] sm:max-w-[180px]" />
            {
              career.facultyContactInfo && (
                <CustomBadge 
                  bgColor="ACCENT_TENTH" 
                  label={career.facultyContactInfo} 
                  /* Quitamos line-clamp-1 y forzamos whitespace-normal para que el texto haga wrap */
                  className="text-[9px] whitespace-normal text-left break-words leading-tight px-2 py-1" 
                />
              )
            }
          </div>
        </div>
      </CardContent>
    </Card>
  );
};