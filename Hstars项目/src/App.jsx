import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Graphic from './pages/Graphic.jsx'
import Home from './pages/Home.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ThreeD from './pages/ThreeD.jsx'
import { ROUTER_BASENAME } from './routerConfig.js'

export default function App() {
  return (
    <BrowserRouter basename={ROUTER_BASENAME}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="graphic" element={<Graphic />} />
          <Route path="3d" element={<ThreeD />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
