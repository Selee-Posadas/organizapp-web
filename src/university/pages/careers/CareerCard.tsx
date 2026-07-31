import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, Pencil, Trash2 } from "lucide-react";
import type { Career } from "@/university/domain/entities/career.entity";
import { useNavigate } from "react-router";

interface Props {
  career: Career;
  onEdit: (career: Career) => void;
  onDelete?: (careerId: string) => void;
}

export const CareerCard = ({ career, onEdit, onDelete }: Props) => {
  const navigate = useNavigate();

  return (
    <Card className="group relative border-4 border-black p-6 bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between">
          <div className="p-3 bg-[var(--accent-primary)] border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <GraduationCap size={24} className="text-black" />
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={() => onEdit(career)}
              className="text-black hover:bg-[var(--accent-secondary)] border-2 border-black h-10 w-10 p-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none"
              title="Editar carrera"
            >
              <Pencil size={18} />
            </Button>

            {onDelete && (
              <Button
                onClick={() => onDelete(career.id)}
                className="text-red-500 hover:bg-red-50 border-2 border-black h-10 w-10 p-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none"
                title="Eliminar carrera"
              >
                <Trash2 size={18} />
              </Button>
            )}
          </div>
        </div>

        <h3 className="mt-6 text-2xl font-black uppercase leading-tight text-black">
          {career.name}
        </h3>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-[10px] font-black bg-black text-white px-2 py-1 uppercase tracking-wider">
            Activa
          </span>
          {career.institution && (
            <span className="text-[10px] font-black bg-[var(--accent-secondary)] text-black border border-black px-2 py-1 uppercase">
              {career.institution}
            </span>
          )}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t-2 border-black/10">
        <Button
          onClick={() => navigate(`/university/careers/${career.id}/plan`)}
          className="w-full bg-[var(--accent-primary)] border-4 border-black font-black uppercase text-xs h-12 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all text-black"
        >
          Ver Plan de Estudios
        </Button>
      </div>
    </Card>
  );
};