import { useApiVersion } from '../hooks';
import './ApiVersion.css';

export function ApiVersion() {
  const { data, isLoading, error } = useApiVersion();

  if (isLoading) {
    return (
      <div className="api-version loading">
        <span className="version-spinner"></span>
        Carregando versão...
      </div>
    );
  }

  if (error) {
    return (
      <div className="api-version error">
        <svg className="version-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Erro ao carregar versão da API
      </div>
    );
  }

  return (
    <div className="api-version success">
      <svg className="version-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <span>API Versão:</span>
      <strong className="version-number">{data?.versao}</strong>
    </div>
  );
}
