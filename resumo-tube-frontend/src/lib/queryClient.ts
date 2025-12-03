import { QueryClient } from '@tanstack/react-query';

/**
 * Configuração do React Query Client
 *
 * Define configurações padrão para todas as queries e mutations
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Configurações padrão para queries
      retry: 1, // Tenta novamente 1 vez em caso de erro
      refetchOnWindowFocus: false, // Não refaz query quando janela ganha foco
      staleTime: 1000 * 60, // 1 minuto - considera dados "fresh" por esse período
      cacheTime: 1000 * 60 * 5, // 5 minutos - mantém em cache por esse período
    },
    mutations: {
      // Configurações padrão para mutations
      retry: 0, // Não tenta novamente em caso de erro
    },
  },
});
