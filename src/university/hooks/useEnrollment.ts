import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { Enrollment } from "../domain/entities/enrollment.entity";
import { getEnrollmentsAction } from "../actions/get-enrollments.actions";
import { createUpdateEnrollmentAction, deleteEnrollmentAction } from "../actions/create-update-delete-enroll.action";

export const useEnrollment = (id: string) => {
  const queryClient = useQueryClient();


  const enrollmentQuery = useQuery({
    queryKey: ['enrollment', { id }],
    queryFn: () => getEnrollmentsAction({ subjectId: id }),
    retry: false,
    enabled: !!id && id !== 'new',
  });

  const enrollmentMutation = useMutation({
    mutationFn: createUpdateEnrollmentAction,
    onSuccess: (enrollment: Enrollment) => {
      queryClient.invalidateQueries({ queryKey: ['enrollments'] });
      queryClient.invalidateQueries({ queryKey: ['subjects'] });
      queryClient.invalidateQueries({ queryKey: ['enrollment', { id: enrollment.id }] });
      queryClient.setQueryData(['enrollment', { id: enrollment.id }], enrollment);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (enrollmentId: string) => deleteEnrollmentAction(enrollmentId),
    onSuccess: (_, deletedId) => {
      queryClient.invalidateQueries({ queryKey: ['subjects'] });
      queryClient.removeQueries({ queryKey: ['enrollment', { id: deletedId }] });
      queryClient.removeQueries({queryKey: ['enrollment', deletedId]});
    },
  });

  return {
    
    enrollmentQuery,
    enrollmentMutation,
    deleteMutation,
    
    saveEnrollment: enrollmentMutation.mutateAsync,
    deleteEnrollment: deleteMutation.mutateAsync,
  };
};