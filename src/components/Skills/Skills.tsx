const skillGroups = [
  {
    title: 'Languages',
    items: ['C++', 'Python', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'C', 'Dart'],
  },
  { title: 'Frameworks', items: ['React', 'Node.js', 'FastAPI', 'Flutter', 'Redux'] },
  { title: 'APIs & protocols', items: ['gRPC', 'REST', 'WebSockets', 'HTTP/2'] },
  {
    title: 'Testing & DevOps',
    items: [
      'Cypress',
      'Mocha',
      'Robot Framework',
      'Selenium',
      'Vitest',
      'Docker',
      'GitHub Actions',
      'Git',
    ],
  },
];

export function Skills() {
  return (
    <section
      className="section section-bordered container"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="section-heading">
        <p className="section-index">WHAT I WORK WITH</p>
        <h2 id="skills-title">
          Technical skills<span className="accent">.</span>
        </h2>
        <p className="section-intro">Languages, frameworks, and tools I’ve worked with.</p>
      </div>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
