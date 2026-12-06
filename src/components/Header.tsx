import { Link, NavLink } from 'react-router-dom';
import './Header.css';

export default function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="title">
        {/* Create VS logo using svg */}
        <svg
          className="logo-svg"
          width="46"
          height="46"
          viewBox="0 0 64 64"
          role="img"
          aria-label="VS Logo"
        >
          <defs>
            <linearGradient id="vsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>

          <circle
            cx="32"
            cy="32"
            r="29"
            fill="url(#vsGrad)"
            stroke="rgba(255, 255, 255, 0.35)"
            strokeWidth="2"
          />

          <circle
            cx="32"
            cy="32"
            r="24"
            fill="none"
            stroke="rgba(255, 255, 255, 0.18)"
            strokeWidth="1"
          />

          <text
            x="32"
            y="39"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Arial, sans-serif"
            fontSize="22"
            fontWeight="700"
            letterSpacing="1"
          >
            VS
          </text>
        </svg>
        <span className="name">Vasilios Seitaridis</span>
      </Link>

      <nav aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/coursework">Coursework</NavLink>
        <NavLink to="/resume">Resume</NavLink>
        <NavLink to="/running">Running</NavLink>
        <NavLink to="/gallery">Gallery</NavLink>
      </nav>
    </header>
  );
}
