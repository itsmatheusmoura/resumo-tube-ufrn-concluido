import api from './client';
import type {
  ProcessarAudioRequest,
  ProcessarAudioResponse,
  UrlModel,
  VersaoResponse,
  AudioListParams,
} from './types';

export const audioService = {
  versao: async (): Promise<VersaoResponse> => {
    const response = await api.get<VersaoResponse>('/versao');
    return response.data;
  },

  processar: async (data: ProcessarAudioRequest): Promise<ProcessarAudioResponse> => {
    const response = await api.post<ProcessarAudioResponse>('/audio/processar', data);
    return response.data;
  },

  listar: async (params?: AudioListParams): Promise<UrlModel[]> => {
    const response = await api.get<UrlModel[]>('/audio/', {
      params: {
        offset: params?.offset || 0,
        limit: params?.limit || 100,
      },
    });
    return response.data;
  },
};
