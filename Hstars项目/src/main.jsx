import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { ROUTER_BASENAME } from './routerConfig.js'
import './styles/index.css'

const { pathname, search, hash } = window.location
const isMountedUnderBasename =
  pathname === ROUTER_BASENAME || pathname.startsWith(`${ROUTER_BASENAME}/`)

if (!isMountedUnderBasename) {
  const relativePath = pathname === '/' ? '/' : pathname
  window.history.replaceState(
    null,
    '',
    `${ROUTER_BASENAME}${relativePath}${search}${hash}`,
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
