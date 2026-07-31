import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getContactsAction } from "../actions/get-contacts.action";
import { useSearchParams } from "react-router";
import type { ContactRule } from "../domain/entities/contact.entity";
import { createUpdateContactAction, deleteContactAction } from "../actions/create-update-delete-contact.action";

export const useContacts = () => {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();

  const name = searchParams.get("name") || undefined;
  const role = searchParams.get("role") || undefined;
  const institution = searchParams.get("institution") || undefined;
  const subjectId = searchParams.get("subjectId") || undefined;
  const careerId = searchParams.get("careerId") || searchParams.get("carrerId") || undefined;

  const contactQuery = useQuery({
    queryKey: ["contacts", { name, role, institution, subjectId, careerId }],
    queryFn: () =>
      getContactsAction({
        name,
        role: role as ContactRule,
        institution,
        subjectId,
        careerId,
      }),
  });

  const contactsMutation = useMutation({
    mutationFn: createUpdateContactAction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (contactId: string) => deleteContactAction(contactId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
    },
  });

  return {
    contactQuery,
    data: contactQuery.data ?? [],
    contacts: contactQuery.data ?? [],
    isLoading: contactQuery.isLoading,
    isError: contactQuery.isError,
    contactsMutation,
    deleteMutation,

    saveContact: contactsMutation.mutateAsync,
    deleteContact: deleteMutation.mutateAsync,
  };
};