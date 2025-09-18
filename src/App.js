import './App.css';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
    </div>
  );
}

export default App;
