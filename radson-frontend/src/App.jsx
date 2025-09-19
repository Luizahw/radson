import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import MedicalStaff from './components/MedicalStaff';
import Services from './components/Services';
import ExamPreps from './components/ExamPreps';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans">
      <Header />
      <main>
        <Hero />
        <About />
        <MedicalStaff />
        <Services />
        <ExamPreps />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App