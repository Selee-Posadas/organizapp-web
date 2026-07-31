import CustomSpinner from "@/components/custom/CustomSpinner";
import { Button } from "@/components/ui/button";
import { useContact, useContactById } from "@/university/hooks/useContact";
import { useUniversityStore } from "@/university/store/useUniversityStore";

export const DeleteContactModal = () => {
  const { isDeleteContactOpen, closeDeleteContact, deleteContactId } = useUniversityStore();

  const { data: contact, isLoading } = useContactById(deleteContactId || "");
  const { deleteContact, deleteMutation } = useContact(deleteContactId || "");

  if (!isDeleteContactOpen) return null;

  const handleDelete = async () => {
    if (!deleteContactId) return;

    try {
      await deleteContact(deleteContactId);
      closeDeleteContact();
    } catch (error) {
      console.error("Error al eliminar el contacto", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-(--color-bg) border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] max-w-md w-full text-black space-y-6">
        {isLoading ? (
          <div className="flex flex-col items-center gap-4 py-10">
            <CustomSpinner />
            <p className="font-black uppercase text-xs">Cargando contacto...</p>
          </div>
        ) : (
          <>
            <header className="space-y-2">
              <h2 className="text-3xl font-black uppercase italic leading-none text-red-600">
                ¿Eliminar Contacto?
              </h2>
              <div className="h-2 w-20 bg-red-600 border-2 border-black" />
            </header>
            <div className="space-y-3 font-bold">
              <p className="text-sm">
                Estás a punto de eliminar el contacto{" "}
                <span className="font-black underline uppercase">
                  {contact?.name || "este contacto"}
                </span>
                .
              </p>
              <p className="text-xs text-black/70 italic border-l-4 border-black pl-3 py-1 bg-red-50">
                ⚠️ Esta acción no se puede deshacer y se perderá el registro del contacto.
              </p>
            </div>
            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                disabled={deleteMutation?.isPending}
                onClick={handleDelete}
                className="flex-1 bg-red-500 hover:bg-red-600 border-4 border-black font-black uppercase text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
              >
                {deleteMutation?.isPending ? "Eliminando..." : "Sí, eliminar"}
              </Button>
              <Button
                type="button"
                onClick={closeDeleteContact}
                className="flex-1 bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
              >
                Cancelar
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};