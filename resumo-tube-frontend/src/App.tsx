import { ProcessarAudioForm } from './components/ProcessarAudioForm'
import { AudioList } from './components/AudioList'
import { ApiVersion } from './components/ApiVersion'
import './App.css'

function App() {
  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo-section">
            <svg
              className="logo-icon"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h1 className="app-title">Resumo Tube</h1>
          </div>
          <p className="app-subtitle">
            Transforme vídeos do YouTube em resumos de áudio
          </p>
          <ApiVersion />
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        <div className="content-wrapper">
          {/* Hero Section */}
          <section className="hero-section">
            <h2 className="section-title">Processar Novo Vídeo</h2>
            <p className="section-description">
              Cole a URL de um vídeo do YouTube e receba o resumo no seu email
            </p>
            <ProcessarAudioForm />
          </section>

          {/* Divider */}
          <div className="section-divider">
            <div className="divider-line"></div>
            <span className="divider-text">Histórico</span>
            <div className="divider-line"></div>
          </div>

          {/* History Section */}
          <section className="history-section">
            <AudioList />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>
          Desenvolvido com React + TypeScript + Vite
        </p>
      </footer>
    </div>
  )
}

export default App
