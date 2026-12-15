// Entry point: index.html loads this file. Its only job is to start React.
import { StrictMode } from 'react'                // dev-only checks that warn about common mistakes
import { createRoot } from 'react-dom/client'     // connects React to the real browser DOM
import App from './App.jsx'                       // your top-level component (what to show)

// Find <div id="root"> in index.html, and render <App /> inside it.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
