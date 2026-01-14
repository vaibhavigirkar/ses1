import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './pages/Navbar'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import Academics from './pages/Academics'
import Admissions from './pages/Admissions'
import BeyondAcademics from './pages/Beyond_academics'
import ContactUs from './pages/Contact_us'
import NewsAndEvents from './pages/News_and_events'
import OurCampus from './pages/Our_campus'
import OurFaculty from './pages/Our_faculty'
import Footer from './pages/Footer'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/beyond-academics" element={<BeyondAcademics />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/news" element={<NewsAndEvents />} />
            <Route path="/campus" element={<OurCampus />} />
            <Route path="/faculty" element={<OurFaculty />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
