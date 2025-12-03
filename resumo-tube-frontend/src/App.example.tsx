import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/queryClient';
import { ProcessarAudioForm } from './components/ProcessarAudioForm';
import { AudioList } from './components/AudioList';
import { ApiVersion } from './components/ApiVersion';

/**
 * Exemplo de App.tsx configurado com React Query
 *
 * Para usar este exemplo:
 * 1. Renomeie este arquivo para App.tsx (ou copie o conteúdo)
 * 2. Certifique-se de que a API está rodando em http://localhost:8000
 * 3. Execute o frontend com `npm run dev`
 */
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5', padding: '20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* Cabeçalho */}
          <header style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h1>Resumo Tube</h1>
            <p style={{ color: '#666' }}>Processamento de Áudio do YouTube</p>
            <ApiVersion />
          </header>

          {/* Formulário de processamento */}
          <ProcessarAudioForm />

          {/* Divider */}
          <hr style={{ margin: '40px 0', border: 'none', borderTop: '1px solid #ddd' }} />

          {/* Lista de URLs */}
          <AudioList />
        </div>
      </div>
    </QueryClientProvider>
  );
}

export default App;
