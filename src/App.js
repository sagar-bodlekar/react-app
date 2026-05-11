import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.js'
import About from './pages/About.js'
import Projects from './pages/Projects.js'
import Services from './pages/Services.js'
import AboutMe from './pages/AboutMe.js'
import ContactUs from './pages/ContactUs.js'
import Navigation from './components/Navigation.js'

function App() {

    return (
        <>
            <Router>
                <Navigation />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/aboutme" element={<AboutMe />} />
                    <Route path="/contact" element={<ContactUs />} />
                </Routes>
            </Router>
        </>

    )

}

export default App;