import { Link } from 'react-router-dom';
import profilePhoto from '../assets/profile.jpeg';
import './Home.css';

export default function Home() {
  return (
    <div className="home-page">
      <section className="bio" aria-label="Biography">
        <img
          src={profilePhoto}
          alt="Portrait of Vasilios Seitaridis"
          className="avatar"
        />

        <div className="bio-text">
          <h1>Vasilios Seitaridis</h1>
          <p className="tagline">
            Software Engineer · Runner · Software Development Student
          </p>
          <p className="summary">
            Welcome to my portfolio. I'm passionate about software
            development, problem-solving, and distance running. Here you can
            explore my academic coursework, view my resume, track my race
            results and personal records, and browse photos from recent races
            and travel.
          </p>

          <div className="actions">
            <Link to="/resume" className="button">
              View Resume
            </Link>
          </div>
        </div>
      </section>

      <section className="home-highlights" aria-label="Site highlights">
        <Link to="/coursework" className="highlight-card">
          <h2>Coursework</h2>
          <p>
            List of class I have taken as part of my Master's 
            in Software Development
          </p>
          <span className="card-link">Explore courses &rarr;</span>
        </Link>

        <Link to="/running" className="highlight-card">
          <h2>Running &amp; PRs</h2>
          <p>
            Race history and personal bests from the 800m to the
            marathon.
          </p>
          <span className="card-link">See race log &rarr;</span>
        </Link>

        <Link to="/gallery" className="highlight-card">
          <h2>Gallery</h2>
          <p>
            Snapshots from race days, hiking, and travel.
          </p>
          <span className="card-link">Browse photos &rarr;</span>
        </Link>
      </section>
    </div>
  );
}
