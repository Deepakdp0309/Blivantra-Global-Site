import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Products from './pages/Products.jsx'
import ExportTerms from './pages/ExportTerms.jsx'
import Contact from './pages/Contact.jsx'
import Insights from './pages/Insights.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/export-terms" element={<ExportTerms />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/insights" element={<Insights />} />
      </Routes>
      <WhatsAppButton />
      <Footer />
    </>
  )
}
