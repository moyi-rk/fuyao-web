import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/App'
import './styles/index.scss'

const app = ReactDOM.createRoot(document.getElementById('root')!)
app.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
