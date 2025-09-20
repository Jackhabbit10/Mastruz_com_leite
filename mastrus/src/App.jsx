import { Routes, Route } from 'react-router-dom'
import Navbar from "./components/Navbar"
import Discografia from './pages/Discografia'
import Contato from "./pages/Contato"
import Formulario from "./pages/Formulario"
import Sobre from "./pages/Sobre"
import Home from "./pages/Home"
import Agenda from './pages/Agenda'
import Fotos from "./pages/Fotos"
import Premios from "./pages/Premios"

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/discografia" element={<Discografia />} />
          <Route path="/fotos" element={<Fotos/>} />
          <Route path="/agenda" element={<Agenda />} />
          <Route path="/premios" element={<Premios />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/feedbacks" element={<Formulario/>} />
          <Route path="*" element={<h2>Página não encontrada</h2>} />
        </Routes>
      </main>
    </>
  )
}
