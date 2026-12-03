import { AboutMe } from '@/components/AboutMe/AboutMe';
import { Experience } from '@/components/Experience/Experience';
import { Footer } from '@/components/Footer/Footer';
import { Skills } from '@/components/Skills/Skills';
import { Travel } from '@/components/Travel/Travel';
import { Welcome } from '@/components/Welcome/Welcome';

export function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Welcome />
      <main id="main">
        <AboutMe />
        <Experience />
        <Skills />
        <Travel />
      </main>
      <Footer />
    </>
  );
}
