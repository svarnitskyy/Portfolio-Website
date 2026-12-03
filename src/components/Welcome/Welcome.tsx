import { Navbar } from '@/components/NavBar/NavBar';

export function Welcome() {
  return (
    <>
      <Navbar />
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-content container">
          <p className="eyebrow">SOFTWARE ENGINEER</p>
          <h1 id="hero-title">
            Hi, I’m Svyatoslav.
            <br />
            <span>Software engineer.</span>
          </h1>
          <p className="hero-description">
            I’m a software engineer who enjoys building useful software, traveling, and spending
            time outdoors.
          </p>
          <a className="hero-link" href="#aboutme">
            More about me <span aria-hidden="true">↓</span>
          </a>
        </div>
        <p className="hero-caption">Glacier Bay National Park, Alaska</p>
      </section>
    </>
  );
}
