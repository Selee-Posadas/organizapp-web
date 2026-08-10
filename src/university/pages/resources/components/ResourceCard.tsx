import { Card, CardContent } from "@/components/ui/card";
import type { Resource } from "@/university/domain/entities/resource.entity";
import { Trash2, ExternalLink, FileText, Video, Link2, CheckCircle2, Circle } from "lucide-react";

interface Props {
  resource: Resource;
  className?: string;
  onClick?: () => void;
  onDelete?: () => void;
  onToggleRead?: () => void;
}

export const ResourceCard = ({
  resource,
  className = "",
  onClick,
  onDelete,
  onToggleRead,
}: Props) => {
  const renderResourceIcon = () => {
    switch (resource.type) {
      case "VIDEO":
        return <Video size={24} />;
      case "LINK":
        return <Link2 size={24} />;
      case "PDF":
      default:
        return <FileText size={24} />;
    }
  };

  return (
    <Card
      onClick={onClick}
      className={`overflow-hidden transition-all hover:-translate-y-1 cursor-pointer border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white relative flex flex-col justify-between rounded-none ${className}`}
    >
      <CardContent className="p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="bg-[var(--accent-mint)] border-2 border-black text-[10px] font-black uppercase px-2.5 py-0.5 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            {resource.typeLabel || "Documento"}
          </span>

          {resource.subjectName && (
            <span className="bg-[var(--accent-secondary)] border-2 border-black text-[10px] font-black uppercase px-2.5 py-0.5 text-black truncate max-w-[140px] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              {resource.subjectName}
            </span>
          )}
        </div>

        <div className="flex items-start gap-4 pt-1">
          <div className="w-12 h-12 bg-[var(--accent-primary)] border-3 border-black font-black flex items-center justify-center text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex-shrink-0">
            {renderResourceIcon()}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-lg md:text-xl font-black uppercase leading-tight text-black line-clamp-2">
              {resource.name}
            </h3>

            {resource.description && (
              <p className="text-xs font-bold text-black/75 mt-1 bg-black/5 p-2 rounded border-2 border-black/20 line-clamp-2 italic">
                "{resource.description}"
              </p>
            )}

            {onToggleRead ? (

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleRead();
                }}
                className={`mt-2 flex items-center gap-1.5 text-[10px] font-black uppercase border-2 border-black px-2 py-0.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all ${
                  resource.isRead
                    ? "bg-green-200 text-green-900"
                    : "bg-amber-100 text-amber-900"
                }`}
              >
                {resource.isRead ? (
                  <>
                    <CheckCircle2 size={12} />
                    <span>✓ Leído</span>
                  </>
                ) : (
                  <>
                    <Circle size={12} />
                    <span>• Pendiente</span>
                  </>
                )}
              </button>
            ) : (
              <span
                className={`inline-block text-[10px] font-bold uppercase mt-1 ${
                  resource.isRead ? "text-green-600" : "text-amber-600"
                }`}
              >
                {resource.isRead ? "✓ Leído" : "• Pendiente"}
              </span>
            )}
          </div>
        </div>

        <div className="pt-3 border-t-2 border-black/10 flex items-center gap-2">
          {resource.url ? (
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex-1 bg-black text-white border-2 border-black font-black uppercase text-xs py-2 px-3 flex items-center justify-center gap-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
            >
              <span>Abrir Enlace</span>
              <ExternalLink size={14} />
            </a>
          ) : (
            <div className="flex-1 bg-gray-200 text-gray-500 border-2 border-black font-black uppercase text-xs py-2 px-3 flex items-center justify-center">
              <span>Sin Enlace</span>
            </div>
          )}

          {onDelete && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              title="Eliminar recurso"
              className="bg-red-500 hover:bg-red-600 border-2 border-black p-2 text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all flex-shrink-0 cursor-pointer"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};