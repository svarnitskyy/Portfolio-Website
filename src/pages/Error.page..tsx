export function ErrorPage() {
  const homeUrl = import.meta.env.BASE_URL;

  return (
    <main className="container error-page">
      <p className="section-index">404 / PAGE NOT FOUND</p>
      <h1>
        Looks like you’re
        <br />
        <span>off the path.</span>
      </h1>
      <p className="hero-description">The page you’re looking for doesn’t exist.</p>
      <a className="button button-primary" href={homeUrl}>
        Back to home <span aria-hidden="true">↗</span>
      </a>
    </main>
  );
}
