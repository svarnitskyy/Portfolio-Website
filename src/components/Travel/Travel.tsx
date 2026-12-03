const photographs = [
  {
    file: 'coast.jpg',
    alt: 'A green mountain rising above the sea',
    location: 'Saint Lucia',
  },
  {
    file: 'paris.jpg',
    alt: 'The Eiffel Tower illuminated at dusk',
    location: 'Paris, France',
  },
  {
    file: 'vineyards.jpg',
    alt: 'Vineyards stretching across a green valley',
    location: 'Douro Valley, Portugal',
  },
];

export function Travel() {
  return (
    <section className="section section-bordered container" aria-labelledby="travel-title">
      <div className="section-heading">
        <p className="section-index">PHOTOGRAPHY</p>
        <h2 id="travel-title">
          Travel photos<span className="accent">.</span>
        </h2>
        <p className="section-intro">Photos I’ve taken while traveling.</p>
      </div>
      <div className="travel-grid">
        {photographs.map(({ file, alt, location }) => (
          <figure
            key={file}
            className={`travel-photo${file === 'paris.jpg' ? ' travel-photo-portrait' : ''}`}
          >
            <img
              src={`${import.meta.env.BASE_URL}Images/travel/${file}`}
              alt={alt}
              loading="lazy"
            />
            {location && (
              <figcaption>
                <span>{location}</span>
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}
