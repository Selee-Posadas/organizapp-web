import { useMutation } from '@tanstack/react-query';
import { saveFocusSession } from '../actions/focus-session.actions';

export const useSaveFocusSession = () => {
  return useMutation({
    mutationFn: saveFocusSession,
  });
};
