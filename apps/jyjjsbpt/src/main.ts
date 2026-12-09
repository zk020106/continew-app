import { createPinia } from 'pinia'
import { createSSRApp } from 'vue'
import { bindStaffSessionHooks } from './api/staff'
import App from './App.uvue'
import { useStaffStore } from './stores/staff'
import 'virtual:uno.css'
import './styles/index.css'

export function createApp() {
  const app = createSSRApp(App)
  const pinia = createPinia()
  app.use(pinia)

  bindStaffSessionHooks({
    getToken: () => useStaffStore(pinia).token,
    onSessionInvalid: () => useStaffStore(pinia).resetLocalState(),
  })

  return { app }
}
