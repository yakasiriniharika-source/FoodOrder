import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './App.css'   // ✅ make sure this file exists at src/App.css

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)