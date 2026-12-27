const baseUrl = import.meta.env.BASE_URL;

// Add image files to public/photography, then list them here with alt text.
const photos = [];

export default function Interests() {
  return (
    <section
      className="shell section interests"
      id="interests"
      aria-labelledby="interests-title"
    >
      <div className="interests-intro">
        <h2 id="interests-title">Outside of work</h2>
        <ul>
          <li>
            <a href="#photography">Photography</a>
          </li>
          <li>Astronomy</li>
          <li>Bike riding</li>
          <li>Guitar</li>
        </ul>
      </div>
      <div className="photography" id="photography">
        <h3>Photography</h3>
        {photos.length ? (
          <div className="photo-gallery">
            {photos.map(({ file, alt, caption }) => (
              <figure key={file}>
                <img
                  src={`${baseUrl}photography/${file}`}
                  alt={alt}
                  loading="lazy"
                />
                {caption && <figcaption>{caption}</figcaption>}
              </figure>
            ))}
          </div>
        ) : (
          <p>I’ll add a few of my favorite photographs here soon.</p>
        )}
      </div>
    </section>
  );
}
