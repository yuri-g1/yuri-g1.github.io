import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { LangProvider } from "./i18n/LangProvider";
import { Cursor } from "./components/Cursor";

function App() {
  return (
    <LangProvider>
      <Cursor />
      <Nav />
      <main className="flex flex-col gap-24 pb-4 md:gap-32">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </LangProvider>
  );
}

export default App;
