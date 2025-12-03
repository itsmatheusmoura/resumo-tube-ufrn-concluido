import { useQuery } from '@tanstack/react-query';
import { audioService } from '../api/audioService';
import type { VersaoResponse } from '../api/types';

export function useApiVersion() {
  return useQuery<VersaoResponse, Error>({
    queryKey: ['api', 'versao'],
    queryFn: audioService.versao,
    staleTime: 1000 * 60 * 60,
    cacheTime: 1000 * 60 * 60 * 24,
    retry: 2,
    refetchOnWindowFocus: false,
  });
}
