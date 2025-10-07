import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import ZoomParallax from './components/ZoomParallax'

const container = document.getElementById('wp-react-root')
if (container) {
  const root = createRoot(container)
  root.render(
    <React.StrictMode>
      <ZoomParallax />
    </React.StrictMode>
  )
}
