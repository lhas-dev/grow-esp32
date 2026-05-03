import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import './index.css'
import Layout from './components/Layout.tsx'
import Dashboard from './pages/Dashboard.tsx'
import Tents from './pages/Tents.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tents" element={<Tents />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
