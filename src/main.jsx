import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App url={new URL(window.location.href)} />
  </StrictMode>
)

// Server-rendered pages arrive with HTML in #root; `npm run dev` (and the fallback after a render error) with an
// empty one.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
