import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const UniversityPagination: React.FC<Props> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <div className="flex items-center justify-center gap-2 pt-8 pb-4">
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="flex items-center gap-1 px-3 py-1.5 bg-white hover:bg-(--accent-quarter) disabled:bg-gray-100 disabled:text-gray-400 border-2 border-black disabled:border-black/30 rounded font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] disabled:shadow-none transition-all cursor-pointer disabled:cursor-not-allowed"
      >
        <ChevronLeft size={16} />
        <span>Anterior</span>
      </button>

      <div className="flex items-center gap-1.5">
        {pages.map((page) => {
          const isActive = page === currentPage;
          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              className={`px-3.5 py-1.5 border-2 border-black rounded font-black text-xs transition-all ${
                isActive
                  ? "bg-(--accent-mint) shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                  : "bg-white hover:bg-(--accent-quarter) shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none cursor-pointer"
              }`}
            >
              {page}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="flex items-center gap-1 px-3 py-1.5 bg-white hover:bg-(--accent-quarter) disabled:bg-gray-100 disabled:text-gray-400 border-2 border-black disabled:border-black/30 rounded font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] disabled:shadow-none transition-all cursor-pointer disabled:cursor-not-allowed"
      >
        <span>Siguiente</span>
        <ChevronRight size={16} />
      </button>
    </div>
  );
};
