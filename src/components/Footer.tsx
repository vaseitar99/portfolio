import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <p className="footer-copy">
        &copy; 2026 Vasilios Seitaridis' Portfolio | All Rights Reserved.
      </p>

      <div className="footer-links">
        <a href="https://github.com/vaseitar99" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/vasilios-seitaridis/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="mailto:vaseitar@gmail.com">Email</a>
      </div>
    </footer>
  );
}
