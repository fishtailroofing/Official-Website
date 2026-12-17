import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { AppProviders } from './providers/AppProviders.tsx'
import { SmoothScrollProvider } from './providers/SmoothScrollProvider.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <SmoothScrollProvider>
        <App />
      </SmoothScrollProvider>
    </AppProviders>
  </StrictMode>,
)
