import { useQuery } from "@tanstack/react-query";
import { getContactByIdAction } from "../actions/get-contact.action";

export const useContactById = (id: string | undefined) => {
  return useQuery({
    queryKey: ['contact', id],
    queryFn: () => getContactByIdAction(id!),
    enabled: !!id && id !== 'new',
  });
};
