// Tipos para a API de Processamento de Áudio

export interface UrlModel {
  id: number;
  url: string;
  email: string;
}

export interface ProcessarAudioRequest {
  url: string;
  email: string;
}

export interface ProcessarAudioResponse {
  message: string;
  url: string;
  email: string;
}

export interface VersaoResponse {
  versao: string;
}

export interface AudioListParams {
  offset?: number;
  limit?: number;
}
