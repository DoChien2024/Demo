import React from "react"
import ReactDom from "react-dom/client"
import './index.css'
import App from './App.jsx'

ReactDom.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
// trong development mode, React cố tình mount component 2 lần để phát hiện bugs.