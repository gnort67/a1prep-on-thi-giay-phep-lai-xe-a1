import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.getRegistrations().then((regs) => {
      // vite-plugin-pwa tự đăng ký service worker ở chế độ build (registerType: autoUpdate).
      // Đoạn này chỉ đảm bảo không có SW cũ orphan trong quá trình phát triển (dev).
      if (import.meta.env.DEV) {
        regs.forEach((r) => r.unregister())
      }
    })
  })
}
