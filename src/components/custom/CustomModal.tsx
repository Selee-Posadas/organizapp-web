import React, { useEffect } from "react";

export interface CustomModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children: React.ReactNode;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
  actions?: React.ReactNode;
  headerAccentColor?: string;
  titleClassName?: string;
  closeOnBackdropClick?: boolean;
  closeOnEsc?: boolean;
  onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void;
  containerClassName?: string;
}

export const CustomModal: React.FC<CustomModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = "md",
  actions,
  headerAccentColor = "bg-(--accent-mint)",
  titleClassName = "text-black",
  closeOnBackdropClick = true,
  closeOnEsc = true,
  onSubmit,
  containerClassName = "",
}) => {
  useEffect(() => {
    if (!isOpen || !closeOnEsc) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeOnEsc, onClose]);

  if (!isOpen) return null;

  const maxWidthClass = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    "2xl": "max-w-2xl",
    "3xl": "max-w-3xl",
  }[maxWidth];

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (closeOnBackdropClick && e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? "modal-title" : undefined}
      onClick={handleBackdropClick}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    >
      <div
        className={`bg-(--color-bg) border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] ${maxWidthClass} w-full text-black space-y-6 ${containerClassName}`}
      >
        {title && (
          <header className="space-y-2">
            <h2
              id="modal-title"
              className={`text-3xl font-black uppercase italic ${titleClassName}`}
            >
              {title}
            </h2>
            <div
              className={`h-2 w-20 border-2 border-black ${headerAccentColor}`}
            />
          </header>
        )}

        {onSubmit ? (
          <form onSubmit={onSubmit} className="space-y-4">
            {children}
            {actions && <div className="flex gap-4 pt-4">{actions}</div>}
          </form>
        ) : (
          <div className="space-y-4">
            {children}
            {actions && <div className="flex gap-4 pt-4">{actions}</div>}
          </div>
        )}
      </div>
    </div>
  );
};
