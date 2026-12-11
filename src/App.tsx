import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

import "./styles/main.css";

const App = () => {
  return (
    <div className="min-h-screen bg-[#fafafa] text-neutral-900 dark:bg-[#0a0a0a] dark:text-neutral-100">
      <Header />
      <main className="max-w-2xl mx-auto px-4 sm:px-6">
        <Hero />
        <div className="space-y-12 sm:space-y-16 pb-12 sm:pb-16">
          <About />
          <Skills />
          <Experience />
          <Projects />
        </div>
        <Footer />
      </main>
    </div>
  );
};

export default App;
