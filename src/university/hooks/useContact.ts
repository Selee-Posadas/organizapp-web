import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getContactByIdAction } from "../actions/get-contact.action";
import { createUpdateContactAction, deleteContactAction } from "../actions/create-update-delete-contact.action";
import type { Contact } from "../domain/entities/contact.entity";

export { useContactById } from "./useContactById";

export const useContact = (id: string) => {
  const queryClient = useQueryClient();

  const contactQuery = useQuery({
    queryKey: ['contact', id],
    queryFn: () => getContactByIdAction(id),
    enabled: !!id && id !== 'new',
  });

  const contactMutation = useMutation({
    mutationFn: createUpdateContactAction,
    onSuccess: (contact: Contact) => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
      queryClient.invalidateQueries({ queryKey: ['contact', contact.id] });
      queryClient.setQueryData(['contact', contact.id], contact);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (contactId: string) => deleteContactAction(contactId),
    onSuccess: (_, deletedId) => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
      queryClient.removeQueries({ queryKey: ['contact', deletedId] });
    },
  });

  return {
    contactQuery,
    contactMutation,
    deleteMutation,

    saveContact: contactMutation.mutateAsync,
    deleteContact: deleteMutation.mutateAsync,
  };
};