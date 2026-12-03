export function AboutMe() {
  return (
    <section className="section container" id="aboutme" aria-labelledby="about-title">
      <div className="about-grid">
        <div className="about-copy">
          <p className="section-index">ABOUT</p>
          <h2 id="about-title">
            About me<span className="accent">.</span>
          </h2>
          <p className="lead">I’m Svyatoslav Varnitskyy.</p>
          <p>
            I’m a software engineer and Iowa State University graduate. I enjoy working on software,
            solving problems, and designing clear, useful experiences.
          </p>
          <p>
            When I’m away from a screen, you’ll probably find me exploring somewhere new, spending
            time outdoors, listening to music, or taking care of my plants.
          </p>
          <a className="text-link" href="mailto:varnitskyysvyatoslav@gmail.com">
            Say hello <span aria-hidden="true">↗</span>
          </a>
        </div>
        <figure className="portrait-wrap">
          <img src={`${import.meta.env.BASE_URL}Images/self.JPG`} alt="Svyatoslav Varnitskyy" />
          <figcaption>Svyatoslav Varnitskyy</figcaption>
        </figure>
      </div>
    </section>
  );
}
