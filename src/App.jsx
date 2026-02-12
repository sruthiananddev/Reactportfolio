
import Navbar from "./components/navbar"
import About from "./pages/about"
import Contact from "./pages/contact"
import Projects from "./pages/projects"
import Footer from "./components/footer"
import Skills from "./pages/skills"
import Home from "./pages/home"

function App() {
  return (
    <>

    <div className="bg-gray-950 text-white">
      <Navbar />
      <Home />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
    </>
  )
}

export default App
