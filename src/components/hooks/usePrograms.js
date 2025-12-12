import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  fetchPrograms,
  fetchProgramById,
  createProgram,
  updateProgram,
  deleteProgram,
} from '../../api/programsApi';

const QUERY_KEYS = {
  PROGRAMS: 'programs',
  PROGRAM: 'program',
};

export const usePrograms = (options = {}) =>
  useQuery({
    queryKey: [QUERY_KEYS.PROGRAMS],
    queryFn: fetchPrograms,
    refetchInterval: 30000,
    ...options,
  });

export const useProgram = (id) =>
  useQuery({ queryKey: [QUERY_KEYS.PROGRAM, id], queryFn: () => fetchProgramById(id), enabled: !!id });

export const useProgramExtra = (id) =>
  useQuery({
    queryKey: [QUERY_KEYS.PROGRAM, id, 'extra'],
    queryFn: () => fetchProgramExtraById(id),
    enabled: !!id,
  });

export const useCreateProgram = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createProgram,
    onMutate: async (newProgram) => {
      await queryClient.cancelQueries({ queryKey: [QUERY_KEYS.PROGRAMS] });
      const previous = queryClient.getQueryData([QUERY_KEYS.PROGRAMS]);
      queryClient.setQueryData([QUERY_KEYS.PROGRAMS], [...(previous || []), { ...newProgram, id: Date.now() }]);
      return { previous };
    },
    onError: (error, newProgram, ctx) => {
      queryClient.setQueryData([QUERY_KEYS.PROGRAMS], ctx.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PROGRAMS] });
    },
  });
};

export const useUpdateProgram = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateProgram,
    onMutate: async (data) => {
      await queryClient.cancelQueries({ queryKey: [QUERY_KEYS.PROGRAMS] });
      const previous = queryClient.getQueryData([QUERY_KEYS.PROGRAMS]);
      queryClient.setQueryData([QUERY_KEYS.PROGRAMS], previous.map(p => p.id === data.id ? { ...p, ...data } : p));
      return { previous };
    },
    onError: (error, upd, ctx) => {
      queryClient.setQueryData([QUERY_KEYS.PROGRAMS], ctx.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PROGRAMS] });
    },
  });
};

export const useDeleteProgram = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteProgram,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: [QUERY_KEYS.PROGRAMS] });
      const previous = queryClient.getQueryData([QUERY_KEYS.PROGRAMS]);
      queryClient.setQueryData([QUERY_KEYS.PROGRAMS], previous.filter(p => p.id !== id));
      return { previous };
    },
    onError: (error, id, ctx) => {
      queryClient.setQueryData([QUERY_KEYS.PROGRAMS], ctx.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PROGRAMS] });
    },
  });
};