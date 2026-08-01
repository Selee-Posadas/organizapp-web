import CustomSpinner from "@/components/custom/CustomSpinner";
import { Button } from "@/components/ui/button";
import { useContact, useContactById } from "@/university/hooks/useContact";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { CustomModal } from "@/components/custom/CustomModal";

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
    <CustomModal
      isOpen={isDeleteContactOpen}
      onClose={closeDeleteContact}
      title={isLoading ? undefined : "¿Eliminar Contacto?"}
      titleClassName="text-red-600 leading-none"
      headerAccentColor="bg-red-600"
      actions={
        isLoading ? undefined : (
          <>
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
          </>
        )
      }
    >
      {isLoading ? (
        <div className="flex flex-col items-center gap-4 py-10">
          <CustomSpinner />
          <p className="font-black uppercase text-xs">Cargando contacto...</p>
        </div>
      ) : (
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
      )}
    </CustomModal>
  );
};