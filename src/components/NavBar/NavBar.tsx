const links = [
  { label: 'About', href: '#aboutme' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
];

export function Navbar() {
  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Svyatoslav Varnitskyy, back to top">
          <span className="brand-monogram" aria-hidden="true">
            SV
          </span>
          <span className="brand-text">
            <span>Svyatoslav Varnitskyy</span>
            <span className="brand-role">Software Engineer</span>
          </span>
        </a>
        <div className="nav-links">
          {links.map(({ label, href }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </div>
        <a className="nav-contact" href="mailto:varnitskyysvyatoslav@gmail.com">
          Get in touch <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
