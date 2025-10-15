import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import store from './app/store';
import { MyStoreProvider } from './MyReduxToolkit/myStoreContext';
createRoot(document.getElementById('root')).render(
  <MyStoreProvider store={store}>
    <App />
  </MyStoreProvider>
)
