import { useState } from 'react';
import { useProcessarAudio } from '../hooks';
import { AxiosError } from 'axios';
import './ProcessarAudioForm.css';

export function ProcessarAudioForm() {
  const [url, setUrl] = useState('');
  const [email, setEmail] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const { mutate, isLoading } = useProcessarAudio({
    onSuccess: (data) => {
      setSuccessMessage(data.message);
      setErrorMessage('');
      setUrl('');
      setEmail('');
    },
    onError: (error: AxiosError) => {
      setSuccessMessage('');

      if (error.response?.status === 422) {
        setErrorMessage('Dados inválidos. Verifique a URL e o email.');
      } else if (error.response?.status === 500) {
        setErrorMessage('Erro no servidor. Tente novamente mais tarde.');
      } else {
        setErrorMessage('Erro ao processar áudio. Tente novamente.');
      }
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');
    mutate({ url, email });
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="audio-form">
        <div className="form-group">
          <label htmlFor="url" className="form-label">
            <svg className="label-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
            URL do YouTube
          </label>
          <input
            id="url"
            type="url"
            className="form-input"
            placeholder="https://www.youtube.com/watch?v=..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            <svg className="label-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Seu Email
          </label>
          <input
            id="email"
            type="email"
            className="form-input"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`submit-button ${isLoading ? 'loading' : ''}`}
        >
          {isLoading ? (
            <>
              <span className="spinner"></span>
              Processando...
            </>
          ) : (
            <>
              <svg className="button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Processar Áudio
            </>
          )}
        </button>
      </form>

      {successMessage && (
        <div className="alert alert-success">
          <svg className="alert-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          {successMessage}
        </div>
      )}

      {errorMessage && (
        <div className="alert alert-error">
          <svg className="alert-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          {errorMessage}
        </div>
      )}
    </div>
  );
}
