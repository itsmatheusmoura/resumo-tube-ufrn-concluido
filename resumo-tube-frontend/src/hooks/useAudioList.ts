import { useQuery } from '@tanstack/react-query';
import { audioService } from '../api/audioService';
import type { UrlModel, AudioListParams } from '../api/types';

export function useAudioList(params?: AudioListParams) {
  const offset = params?.offset || 0;
  const limit = params?.limit || 100;

  return useQuery<UrlModel[], Error>({
    queryKey: ['audio', 'list', offset, limit],
    queryFn: () => audioService.listar({ offset, limit }),
    staleTime: 1000 * 30,
    cacheTime: 1000 * 60 * 5,
    retry: 1,
    refetchOnWindowFocus: true,
  });
}
