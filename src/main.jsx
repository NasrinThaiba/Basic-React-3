import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
// import { Person } from './State'
// import { Person1 } from './NewState'
import MainPage from './StateMain'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Person />
    <Person1 /> */}
    <MainPage />

  </StrictMode>,
)
