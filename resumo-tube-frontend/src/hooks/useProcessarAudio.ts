import { useMutation, useQueryClient } from '@tanstack/react-query';
import { audioService } from '../api/audioService';
import type { ProcessarAudioRequest, ProcessarAudioResponse } from '../api/types';
import { AxiosError } from 'axios';

interface UseProcessarAudioOptions {
  onSuccess?: (data: ProcessarAudioResponse) => void;
  onError?: (error: AxiosError) => void;
}

export function useProcessarAudio(options?: UseProcessarAudioOptions) {
  const queryClient = useQueryClient();

  return useMutation<ProcessarAudioResponse, AxiosError, ProcessarAudioRequest>({
    mutationFn: audioService.processar,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['audio', 'list'] });

      options?.onSuccess?.(data);
    },
    onError: (error) => {
      options?.onError?.(error);
    },
  });
}
