export function Experience() {
  return (
    <section
      className="section section-bordered container"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="section-heading">
        <p className="section-index">BACKGROUND</p>
        <h2 id="experience-title">
          Experience & education<span className="accent">.</span>
        </h2>
        <p className="section-intro">My experience, education, and a selected project.</p>
      </div>
      <div className="experience-list">
        <article className="experience-card">
          <div>
            <p className="card-label">AUG 2025 — PRESENT</p>
            <h3>Avantor</h3>
          </div>
          <div>
            <p className="role-title">Software Engineer</p>
            <p>Barrington, Illinois</p>
          </div>
        </article>
        <article className="experience-card">
          <div>
            <p className="card-label">2023 &amp; 2024</p>
            <h3>John Deere</h3>
          </div>
          <div>
            <p className="role-title">Software Engineering Intern</p>
            <p>
              Built React and TypeScript tools for bulk editing, and Node.js developer tools used
              across engineering teams.
            </p>
          </div>
        </article>
        <article className="experience-card">
          <div>
            <p className="card-label">SELECTED PROJECT</p>
            <h3>HEBSE</h3>
          </div>
          <div>
            <p className="role-title">Binary star research application</p>
            <p>
              Led a team of six building a full-stack application to query multi-terabyte
              binary-star datasets, including natural-language-to-SQL workflows.
            </p>
          </div>
        </article>
        <article className="experience-card">
          <div>
            <p className="card-label">EDUCATION</p>
            <h3>Iowa State University</h3>
          </div>
          <div>
            <p className="role-title">B.S. Software Engineering · 2025</p>
            <p>
              Magna Cum Laude · 3.87 GPA · Dean’s List all semesters. Treasurer of the Iowa State
              Hackathon Club.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
