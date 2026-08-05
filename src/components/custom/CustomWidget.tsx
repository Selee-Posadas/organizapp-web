import { Edit3, Plus, Trash2, type LucideIcon } from "lucide-react";

interface CustomWidgetProps {
    title: string;
    // data?: any;
    icon?: LucideIcon;
    headerColor?: string;
    footerColor?: string;
    bodyColor?: string;
    footerDescription?: string;
    children: React.ReactNode;
    menu?: React.ReactNode;
    onOpenQuickModal: () => void;
    onOpenEditModal: () => void;
    onOpenDeleteModal: () => void;
}
export const CustomWidget = ({
  title,
//   data,
  icon: Icon,
  headerColor,
  footerColor,
  bodyColor = "bg-white",
  footerDescription,
  children,
  menu,
  onOpenQuickModal,
  onOpenEditModal,
  onOpenDeleteModal,
}: CustomWidgetProps) => {
  return (
    <div className={`${bodyColor} flex-1 h-full flex flex-col border-2 border-black  shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-default`}>
      {/* Header */}
      <div className={`${headerColor} flex items-center justify-between gap-2 px-3 py-2 border-b-2 border-black sticky top-0 z-10`}>
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {Icon && <Icon className="w-4 h-4" />}
          <span className="text-sm font-bold uppercase truncate">{title}</span>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {menu}
          <button
            onClick={onOpenQuickModal}
            className="p-1.5 border-2 border-black bg-yellow-100 hover:bg-yellow-300 cursor-pointer"
            title="Agregar tarea rápida"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            onClick={onOpenEditModal}
            className="p-1.5 border-2 border-black bg-blue-100 hover:bg-blue-300 cursor-pointer"
            title="Editar tarea"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            onClick={onOpenDeleteModal}
            className="p-1.5 border-2 border-black bg-red-100 hover:bg-red-300 cursor-pointer"
            title="Eliminar tarea"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Contenido */}
      <div className="flex-1 flex flex-col overflow-hidden">{children}</div>

      {/* Footer */}
      {footerDescription && <div className={` ${footerColor} px-3 py-1.5 border-t-2 border-black bg-white text-xs text-gray-500 truncate`}>{footerDescription}</div>}
    </div>
  );
};