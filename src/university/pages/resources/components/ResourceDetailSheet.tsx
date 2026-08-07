import React from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { useResourceById } from "@/university/hooks/useResourceById";
import { useResource } from "@/university/hooks/useResource";
import CustomSpinner from "@/components/custom/CustomSpinner";
import {
  Edit3,
  Trash2,
  GraduationCap,
  FileText,
  Video,
  Link2,
  ExternalLink,
  CheckCircle2,
  Circle,
  AlignLeft,
} from "lucide-react";
import { CustomBadge } from "@/components/custom/CustomBagdge";

export const ResourceDetailSheet: React.FC = () => {
  const {
    isDetailResourceOpen,
    selectedResourceId,
    closeDetailResource,
    openEditResource,
    openDeleteResource,
  } = useUniversityStore();

  // Traemos el recurso individual fresco desde el backend
  const { data: resource, isLoading } = useResourceById(
    isDetailResourceOpen ? selectedResourceId || undefined : undefined
  );

  // Hook para poder cambiar el estado de lectura desde el detalle
  const { toggleReadResource, toggleReadMutation } = useResource();

  if (!isDetailResourceOpen || !selectedResourceId) return null;

  // Helpers visuales
  const renderIcon = () => {
    if (resource?.type === "VIDEO") return <Video className="w-4 h-4" />;
    if (resource?.type === "LINK") return <Link2 className="w-4 h-4" />;
    return <FileText className="w-4 h-4" />;
  };

  const getTypeLabel = () => {
    if (resource?.type === "VIDEO") return "Video Tutorial";
    if (resource?.type === "LINK") return "Enlace Externo";
    return "Documento PDF";
  };

  const handleToggleRead = async () => {
    if (!resource) return;
    try {
      await toggleReadResource({ id: resource.id, isRead: !resource.isRead });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Sheet open={isDetailResourceOpen} onOpenChange={(open) => !open && closeDetailResource()}>
      <SheetContent side="right" className="flex flex-col justify-between h-full p-0 overflow-hidden bg-[var(--color-bg)] w-full sm:max-w-md border-l-4 border-black">
        
        {isLoading || !resource ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 p-6">
            <CustomSpinner />
            <p className="text-xs font-black uppercase text-black">Cargando recurso...</p>
          </div>
        ) : (
          <>
            {/* HEADER DEL RECURSO */}
            <SheetHeader className="p-6 bg-[var(--accent-primary)] border-b-4 border-black space-y-3 shrink-0">
              <div className="flex items-center gap-2">
                <span className="bg-white border-2 border-black text-[10px] font-black uppercase px-2 py-1 flex items-center gap-1.5 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]">
                  {renderIcon()}
                  {getTypeLabel()}
                </span>
                {resource.subjectName && (
                  <CustomBadge
                    bgColor="ACCENT_SIXTH"
                    label={resource.subjectName}
                    className="text-[10px] px-2 py-1 flex gap-2 items-center truncate max-w-[200px]"
                    icon={<GraduationCap className="w-4 h-4" />}
                  />
                )}
              </div>

              <SheetTitle className="text-2xl md:text-3xl font-black uppercase text-black leading-none tracking-tight">
                {resource.name}
              </SheetTitle>
            </SheetHeader>

            {/* CUERPO CON SCROLL */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              
              {/* BLOQUE 1: ESTADO DE LECTURA (Toggable) */}
              <button
                type="button"
                disabled={toggleReadMutation.isPending}
                onClick={handleToggleRead}
                className={`w-full p-4 border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between rounded-xl transition-all cursor-pointer hover:-translate-y-0.5 ${
                  resource.isRead ? "bg-[var(--accent-mint)]" : "bg-amber-100"
                } ${toggleReadMutation.isPending ? "opacity-70 pointer-events-none" : ""}`}
              >
                <div className="flex flex-col items-start gap-1">
                  <span className="text-[10px] font-black uppercase text-black/60">Estado Actual</span>
                  <span className="text-lg font-black text-black">
                    {resource.isRead ? "Leído / Visto" : "Pendiente"}
                  </span>
                </div>
                {resource.isRead ? (
                  <CheckCircle2 className="w-8 h-8 text-black" />
                ) : (
                  <Circle className="w-8 h-8 text-black" />
                )}
              </button>

              {/* BLOQUE 2: ENLACE / URL */}
              <div className="p-4 bg-white border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3 rounded-xl">
                <h4 className="text-xs font-black uppercase text-black flex items-center gap-1.5 border-b-2 border-black/10 pb-2">
                  <ExternalLink className="w-4 h-4 text-black" /> Acceso al Recurso
                </h4>
                
                {resource.url ? (
                  <div className="space-y-3">
                    <p className="text-xs font-bold text-gray-600 truncate bg-gray-50 p-2 border-2 border-black/10">
                      {resource.url}
                    </p>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center py-2.5 bg-black text-white border-2 border-black font-black text-xs uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
                    >
                      Abrir Enlace Externo
                    </a>
                  </div>
                ) : (
                  <div className="p-3 bg-gray-50 border-2 border-dashed border-black/20 text-center">
                    <p className="text-xs font-bold text-gray-500 italic">No hay URL asociada a este recurso.</p>
                  </div>
                )}
              </div>

              {/* BLOQUE 3: DESCRIPCIÓN O NOTAS */}
              <div className="p-4 bg-white border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3 rounded-xl">
                <h4 className="text-xs font-black uppercase text-black flex items-center gap-1.5 border-b-2 border-black/10 pb-2">
                  <AlignLeft className="w-4 h-4 text-black" /> Leyenda / Notas
                </h4>
                
                {resource.description ? (
                  <p className="text-sm font-bold text-gray-700 whitespace-pre-wrap">
                    {resource.description}
                  </p>
                ) : (
                  <p className="text-xs font-bold text-gray-500 italic text-center p-2">
                    Sin descripción adicional.
                  </p>
                )}
              </div>

            </div>

            {/* FOOTER - ACCIONES */}
            <div className="p-4 border-t-4 border-black bg-white flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  closeDetailResource();
                  openEditResource(resource.id);
                }}
                className="flex-1 py-2.5 bg-[var(--accent-fifth)] hover:bg-[var(--accent-quarter)] border-2 border-black font-black text-xs uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-2 text-black"
              >
                <Edit3 className="w-4 h-4" />
                Editar
              </button>

              <button
                type="button"
                onClick={() => {
                  closeDetailResource();
                  openDeleteResource(resource.id);
                }}
                className="py-2.5 px-4 bg-red-300 hover:bg-red-400 border-2 border-black font-black text-xs uppercase text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};