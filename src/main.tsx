import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import PageRoute from './routes/PageRoute'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PageRoute />
  </StrictMode>,
)
