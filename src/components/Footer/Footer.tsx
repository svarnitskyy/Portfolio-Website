export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="section-index">CONTACT</p>
            <h2>
              Get in touch<span>.</span>
            </h2>
            <p>Feel free to reach out by email or connect with me online.</p>
          </div>
          <a className="button button-primary" href="mailto:varnitskyysvyatoslav@gmail.com">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Svyatoslav Varnitskyy</span>
          <div>
            <a href="https://github.com/svarnitskyy" target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/svyatoslav-varnitskyy/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
