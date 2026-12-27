import { featuredProjects, otherProjects } from './projects.js';
import Interests from './Interests.jsx';
import ProjectPipeline from './ProjectPipeline.jsx';

const baseUrl = import.meta.env.BASE_URL;

function Arrow({ direction = 'right' }) {
  const paths = {
    right: 'M3 8h9m-4-4 4 4-4 4',
    down: 'M8 3v9m-4-4 4 4 4-4',
    external: 'M4 12l8-8M5 4h7v7',
  };

  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d={paths[direction]}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function Header() {
  return (
    <header className="site-header" id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="shell header-inner">
        <a className="wordmark" href="#top">
          Prakhar Raj<span>.</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#work">Projects</a>
          <a className="nav-contact" href="#contact">
            Contact <Arrow direction="external" />
          </a>
        </nav>
      </div>
    </header>
  );
}

function Introduction() {
  return (
    <section className="intro" aria-labelledby="intro-title">
      <div className="shell intro-layout">
        <div className="intro-copy">
          <h1 id="intro-title">
            Prakhar <span>Raj.</span>
          </h1>
          <p className="intro-role">Software engineering & Deep Learning</p>
          <p className="intro-description">
            I build scalable systems that turn messy data into something people can
            inspect, understand, and use. I also love messing around with Deep Learning Systems (mathematically).
          </p>
          <a className="hero-link" href="#about">
            About me <Arrow direction="down" />
          </a>
        </div>
        <figure className="hero-portrait">
          <img
            src={`${baseUrl}portrait.webp`}
            alt="Prakhar Raj outdoors at night"
            width="960"
            height="1280"
          />
        </figure>
      </div>
    </section>
  );
}

function Background() {
  return (
    <section
      className="shell section background"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="background-intro">
        <h2 id="about-title">About me</h2>
        <p>
          I study computer science and engineering at Thapar Institute of
          Engineering & Technology. I’m drawn to problems where software has to
          make sense of evidence, whether that’s API documentation, accounting
          records, or a signal buried in noise.
        </p>
      </div>
      <div className="experience">
        <h3>Experience</h3>
        <article className="experience-entry">
          <div>
            <h4>Visa</h4>
            <p>Software Engineer Intern · 2026</p>
          </div>
          <p>
            Built an agentic tool that flags drift between Visa’s developer
            documentation and its Java Spring Boot codebase during testing,
            giving teams a chance to fix mismatches before release.
          </p>
        </article>
        <article className="experience-entry">
          <div>
            <h4>India Space Academy</h4>
            <p>Data-Driven Astronomy Intern · 2025</p>
          </div>
          <p>
            Analyzed Type Ia supernovae and worked with astronomical data using
            Astropy.
          </p>
        </article>
      </div>
    </section>
  );
}

function ProjectArtwork({ id }) {
  if (id === 'arthai') {
    return (
      <div className="project-art audit-art">
        <ol aria-label="ArthAI workflow">
          <li>Tally export</li>
          <li>Audit run</li>
          <li>Evidence review</li>
        </ol>
      </div>
    );
  }

  if (id === 'bridge') {
    return (
      <div
        className="project-art bridge-art"
        role="img"
        aria-label="Architecture diagram: accelerometer data feeds a temporal convolutional branch and an FSE-LSTM branch for anomaly detection."
      >
        <div className="bridge-input">Accelerometer data</div>
        <div className="bridge-branches">
          <span>Temporal convolution</span>
          <span>FSE-LSTM</span>
        </div>
        <div className="bridge-output">Anomaly detection</div>
      </div>
    );
  }

  return (
    <figure className="project-art telescope-art">
      <img
        src={`${baseUrl}telescope.webp`}
        alt="The pyramidal horn antenna built for the 21 cm radio telescope"
        loading="lazy"
        width="690"
        height="920"
      />
      <figcaption>21 cm hydrogen line · 1,420 MHz</figcaption>
    </figure>
  );
}

function ProjectCard({ project }) {
  const hasPipeline = project.id === 'arthai' || project.id === 'bridge';

  return (
    <article className={`project-card project-${project.id}`}>
      <ProjectArtwork id={project.id} />
      {hasPipeline && (
        <ProjectPipeline id={project.id} className="pipeline-desktop" />
      )}
      <div className="project-copy">
        <h3>{project.title}</h3>
        <p className="project-category">{project.category}</p>
        <p>{project.intro}</p>
        <details>
          <summary>
            <span className="read-more">Read more</span>
            <span className="read-less">Read less</span>
            <span className="visually-hidden"> about {project.title}</span>
            <span className="disclosure-icon" aria-hidden="true" />
          </summary>
          <div className="case-study">
            {hasPipeline && (
              <ProjectPipeline id={project.id} className="pipeline-mobile" />
            )}
            {project.details.map(([heading, description]) => (
              <div key={heading}>
                <h4>{heading}</h4>
                <p>{description}</p>
              </div>
            ))}
            {project.id === 'telescope' && <TelescopePlots />}
          </div>
        </details>
      </div>
    </article>
  );
}

function TelescopePlots() {
  const plots = [
    [
      'hydrogen-spectrum.webp',
      'Recorded spectrum with a distinct hydrogen-line peak above the baseline',
      'Hydrogen-line detection from our telescope recordings.',
      1100,
      498,
    ],
    [
      'galactic-rotation.webp',
      'Measured rotation speed by galactocentric radius and terminal velocity by Galactic longitude, compared with the Clemens model',
      'Our Milky Way rotation curve and terminal-velocity measurements, compared with Clemens (1985).',
      1290,
      509,
    ],
  ];

  return plots.map(([file, alt, caption, width, height]) => (
    <figure className="spectrum" key={file}>
      <a
        href={`${baseUrl}${file}`}
        aria-label={`Open full-size graph: ${caption}`}
      >
        <img
          src={`${baseUrl}${file}`}
          alt={alt}
          loading="lazy"
          width={width}
          height={height}
        />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  ));
}

function Work() {
  return (
    <section className="work section" id="work" aria-labelledby="work-title">
      <div className="shell">
        <h2 id="work-title">My projects</h2>
        <div className="project-list">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <div className="more-work">
          <h3>More projects</h3>
          <ul>
            {otherProjects.map(({ title, description, url }) => (
              <li key={title}>
                <a href={url}>
                  <strong>{title}</strong>
                  <span>{description}</span>
                  <Arrow direction="external" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer
      className="contact section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="shell contact-inner">
        <h2 id="contact-title">Let’s talk.</h2>
        <div className="contact-links">
          <a href="mailto:1prakhar.raj@gmail.com">
            Email <Arrow direction="external" />
          </a>
          <a href="https://github.com/prakharraj11">
            GitHub <Arrow direction="external" />
          </a>
          <a href="https://www.linkedin.com/in/prakharraj11/">
            LinkedIn <Arrow direction="external" />
          </a>
          <a href="https://leetcode.com/u/prakhar_raj_7/">
            LeetCode <Arrow direction="external" />
          </a>
          <a href={`${baseUrl}Prakhar-Raj-Resume.pdf`}>
            Résumé <Arrow direction="external" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Introduction />
        <Background />
        <Work />
        <Interests />
      </main>
      <Contact />
    </>
  );
}
