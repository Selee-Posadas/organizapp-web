import { Loader2 } from "lucide-react";

export const FullPageLoader = () => {
  return (
    <div className="min-h-screen w-full bg-background flex flex-col items-center justify-center p-4">
      <div className="flex flex-col items-center gap-4 bg-surface p-8 rounded-lg border-3 border-brutal-border shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <Loader2 className="h-10 w-10 animate-spin text-accent-primary" />
        <p className="font-heading uppercase tracking-widest text-sm text-brutal-text">
          Cargando OrganizApp...
        </p>
      </div>
    </div>
  );
};
