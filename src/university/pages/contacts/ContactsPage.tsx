import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import { Search, Plus } from "lucide-react";
import { CustomHeader } from "@/components/custom/CustomHeader";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { BrutalInput } from "@/components/custom/BrutalInput";
import { ContactCard } from "@/university/components/contacts/ContactCard";
import { useContacts } from "@/university/hooks/useContacts";
import { UniversityFilterPills } from "@/university/components/UniversityFilterPilss";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { NewContactModal } from "./NewContactModal";
import { EditContactModal } from "./EditContactModal";
import { DeleteContactModal } from "./DeleteContactModal";


export const ContactsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { 
      openNewContact, 
      openEditContact,
      openDeleteContact
    } = useUniversityStore();
  
  const currentRole = searchParams.get("role") || "ALL";
  const currentName = searchParams.get("name") || "";

  const [searchTerm, setSearchTerm] = useState(currentName);

  const { data: contacts = [], isLoading } = useContacts();


  const contactOptions = [
    { id: "ALL", label: "Todo", count: contacts.length },
    {
      id: "PROFESSOR",
      label: "Profesor/a",
      count: contacts.filter((c) => c.role === "PROFESSOR").length,
    },
    {
      id: "PEER",
      label: "Compañero/a",
      count: contacts.filter((c) => c.role === "PEER").length,
    },
    {
      id: "TUTOR",
      label: "Tutor/a",
      count: contacts.filter((c) => c.role === "TUTOR").length,
    },
  ];


  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const currentNameParam = searchParams.get("name") || "";
      if (currentNameParam !== searchTerm) {
        const newParams = new URLSearchParams(searchParams);
        if (searchTerm) {
          newParams.set("name", searchTerm);
        } else {
          newParams.delete("name");
        }
        setSearchParams(newParams);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, searchParams, setSearchParams]);



  const handleSelectRole = (roleId: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (roleId === "ALL") {
      newParams.delete("role");
    } else {
      newParams.set("role", roleId);
    }
    setSearchParams(newParams);
  };

  return (
    <div className="space-y-6 pb-12 bg-[var(--color-bg)] min-h-screen text-black">
      {/* Header Neobrutalista */}
      <CustomHeader
        title="Contactos"
        description="Directorio de profesores, compañeros y tutores"
        colorHeader="accent-quarter"
        icon={<Plus size={16}/>}
        buttonAction={openNewContact}
        colorButton="accent-secondary"
      />

      <div className="px-6 md:px-12 space-y-6">
        {/* Barra de Herramientas: Input + Pills */}
        <div className="space-y-4">
          {/* Input de Búsqueda Neobrutalista */}
          <BrutalInput
            placeholder="Buscar contacto por nombre..."
            icon={Search}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            containerClassName="mb-0 max-w-lg pb-4"
          />

          {/* Filtros en Pills (Tus UniversityFilterPills) */}
          <UniversityFilterPills
            options={contactOptions}
            selectedId={currentRole}
            onSelect={handleSelectRole}
          />
        </div>

        {/* Estado de Carga / Contenido */}
        {isLoading ? (
          <CustomSpinner />
        ) : contacts.length === 0 ? (
          <div className="border-4 border-black p-8 bg-white text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] max-w-lg">
            <p className="font-black uppercase text-xl">Sin contactos</p>
            <p className="text-xs font-bold mt-1 opacity-60">
              No se encontraron personas con ese criterio de búsqueda.
            </p>
          </div>
        ) : (
          /* Grid Responsiva de Cards */
          <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-4">
            {contacts.map((contact) => (
              <ContactCard 
              key={contact.id} 
              contact={contact}
              onClick={() => openEditContact(contact.id)}
              onDelete={() => openDeleteContact(contact.id)}
              />
            ))}
          </div>
        )}
      </div>
       <NewContactModal />
            <EditContactModal />
            <DeleteContactModal />
    </div>
  );
};