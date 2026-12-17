import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/manrope/wght.css'
import '@fontsource-variable/space-grotesk/wght.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import './styles.css'
import App from './App'

const container = document.getElementById('root')!
if (container.hasChildNodes()) {
  hydrateRoot(container, <App />)
} else {
  createRoot(container).render(<App />)
}
