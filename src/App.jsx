import Header from './components/Header';
import Profile from './components/Profile';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Header />
      <main>
        <Profile />
        <Experience />
        <Education />
        <Skills />
        <Certifications />
      </main>
      <Footer />
    </div>
  );
}

export default App;
