import { Loader2 } from "lucide-react";

const CustomSpinner = () => {
  return (

    <div className="flex items-center justify-center w-full min-h-[80vh]">
      

      <div className="bg-[var(--accent-quarter)] border-4 border-black p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex items-center gap-3 animate-pulse">
        

        <Loader2 className="w-6 h-6 text-black animate-spin" />
        

        <span className="font-black text-sm md:text-base uppercase tracking-widest text-black">
          Cargando datos...
        </span>
        
      </div>
    </div>
  );
};

export default CustomSpinner;