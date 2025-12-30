import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Ensure background image is applied (fallback for CSS loading issues)
const ensureBackground = () => {
  const html = document.documentElement;
  const body = document.body;
  const root = document.getElementById('root');
  const htmlStyles = window.getComputedStyle(html);
  
  // Force apply background to html if not visible
  if (htmlStyles.backgroundImage === 'none' || !htmlStyles.backgroundImage.includes('unsplash')) {
    html.style.setProperty('background-color', 'transparent', 'important');
    html.style.setProperty('background-image', 'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80)', 'important');
    html.style.setProperty('background-size', 'cover', 'important');
    html.style.setProperty('background-position', 'center', 'important');
    html.style.setProperty('background-attachment', 'fixed', 'important');
    html.style.setProperty('background-repeat', 'no-repeat', 'important');
    html.style.setProperty('min-height', '100vh', 'important');
  }
  
  // Ensure body is transparent
  body.style.setProperty('background-color', 'transparent', 'important');
  
  // Ensure root doesn't have white background
  if (root) {
    const rootBg = window.getComputedStyle(root).backgroundColor;
    if (rootBg && (rootBg.includes('255, 255, 255') || rootBg === 'white' || rootBg === '#ffffff' || rootBg === 'rgb(255, 255, 255)')) {
      root.style.setProperty('background-color', 'transparent', 'important');
    }
  }
};

// Apply background check after DOM is ready
setTimeout(ensureBackground, 100);
setTimeout(ensureBackground, 500);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
