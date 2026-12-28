import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import '@fontsource/alexandria/500.css'
import '@fontsource/alexandria/700.css'
import '@fontsource/alexandria/800.css'
import '@fontsource/ibm-plex-sans-arabic/400.css'
import '@fontsource/ibm-plex-sans-arabic/500.css'
import '@fontsource/ibm-plex-sans-arabic/600.css'
import './index.css'
import { LangProvider } from './lib/i18n.jsx'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Plan from './pages/Plan.jsx'
import MyPlan from './pages/MyPlan.jsx'
import Place from './pages/Place.jsx'
import Places from './pages/Places.jsx'
import NotFound from './pages/NotFound.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LangProvider>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="plan" element={<Plan />} />
          <Route path="my-plan" element={<MyPlan />} />
          <Route path="places" element={<Places />} />
          <Route path="place/:id" element={<Place />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </LangProvider>
  </StrictMode>,
)
