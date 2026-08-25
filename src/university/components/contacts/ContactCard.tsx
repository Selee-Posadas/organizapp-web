import { Card, CardContent } from "@/components/ui/card";
import type { Contact } from "@/university/domain/entities/contact.entity";
import { getInitials } from "@/utils/helpers/get-initial-word.helper";
import { Mail, Phone, UserCheck, BookOpen, MessageCircle, FileText, Trash2 } from "lucide-react";

interface Props {
  contact: Contact;
  className?: string;
  onClick?: () => void;
  onDelete?: () => void;
}

export const ContactCard = ({ contact, className = "", onClick, onDelete }: Props) => {
  return (
    <Card
      onClick={onClick}
      className={`overflow-hidden transition-all hover:-translate-y-1 cursor-pointer border-4 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] bg-white relative rounded-none w-full text-left flex flex-col ${className}`}
    >
      <CardContent className="p-4 w-full h-full flex items-start justify-start gap-3 sm:gap-4">
        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[var(--accent-primary)] border-3 sm:border-3 border-black font-black text-xl sm:text-2xl flex items-center justify-center text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex-shrink-0">
          <span>{getInitials(contact.name, {maxChars: 2})}</span>
        </div>
        <div className="flex-1 min-w-0 flex flex-col w-full space-y-2">
          <div className="flex items-start justify-between gap-2 w-full">
            
            <div className="flex-1 min-w-0 flex flex-col items-start">
              <span className="inline-flex items-center gap-1 bg-[var(--accent-mint)] border-2 border-black text-[10px] font-black uppercase px-2 py-0.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] mb-1 text-black max-w-full">
                <UserCheck size={12} className="flex-shrink-0" />
                <span className="truncate">{contact.roleLabel}</span>
              </span>

              <h3 
                className="text-lg sm:text-xl font-black uppercase italic leading-tight text-black truncate w-full"
                title={contact.name}
              >
                {contact.name}
              </h3>
            </div>
            {onDelete && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete();
                }}
                title="Eliminar contacto"
                className="bg-red-500 hover:bg-red-600 border-2 border-black p-1.5 text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all flex-shrink-0 mt-0.5 ml-1"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
          {contact.subjectName && (
            <div className="flex w-full">
              <div className="inline-flex max-w-full items-center gap-1.5 bg-[var(--accent-secondary)] border-2 border-black text-[10px] font-bold uppercase px-2 py-0.5 text-black">
                <BookOpen size={12} className="flex-shrink-0" />
                <span className="truncate">{contact.subjectName}</span>
              </div>
            </div>
          )}

          <div className="space-y-1.5 text-xs font-bold text-black/80 pt-2 border-t-2 border-black/10 w-full">
            {contact.email && (
              <div className="flex items-center gap-2 min-w-0 w-full">
                <Mail size={14} className="text-black flex-shrink-0" />
                <a
                  href={`mailto:${contact.email}`}
                  onClick={(e) => e.stopPropagation()}
                  className="hover:underline truncate"
                  title={contact.email}
                >
                  {contact.email}
                </a>
              </div>
            )}

            {contact.phone && (
              <div className="flex items-center gap-2 min-w-0 w-full">
                <Phone size={14} className="text-black flex-shrink-0" />
                <a
                  href={`tel:${contact.phone}`}
                  onClick={(e) => e.stopPropagation()}
                  className="hover:underline truncate"
                >
                  {contact.phone}
                </a>
              </div>
            )}

            {contact.whatsappLink && (
              <div className="flex items-center gap-2 min-w-0 w-full">
                <MessageCircle size={14} className="text-green-600 flex-shrink-0" />
                <a
                  href={contact.whatsappLink.startsWith("http") ? contact.whatsappLink : `https://${contact.whatsappLink}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="hover:underline truncate text-green-700"
                >
                  WhatsApp
                </a>
              </div>
            )}

            {contact.notes && (
              <div className="flex items-start gap-2 text-[11px] font-normal italic pt-1 text-black/70 w-full">
                <FileText size={13} className="text-black flex-shrink-0 mt-0.5" />
                <p className="line-clamp-2 w-full">{contact.notes}</p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};