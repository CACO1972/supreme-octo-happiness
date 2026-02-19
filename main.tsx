import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Nuevo from './pages/Nuevo'
import Antiguo from './pages/Antiguo'
import Portal from './pages/Portal'
import SegundaOpinion from './pages/SegundaOpinion'
import Gracias from './pages/Gracias'
import Layout from './components/Layout'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/nuevo" element={<Nuevo />} />
        <Route path="/antiguo" element={<Antiguo />} />
        <Route path="/portal" element={<Portal />} />
        <Route path="/segunda-opinion" element={<SegundaOpinion />} />
        <Route path="/gracias" element={<Gracias />} />
      </Route>
    </Routes>
  )
}
