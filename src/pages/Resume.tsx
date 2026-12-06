import './Resume.css';

export default function Resume() {
  return (
    <section className="resume-page">
      <div className="resume-header">
        <div>
          <h1>My Resume</h1>
          <p className="resume-subtitle">
            Updated overview of my education, technical skills, and experience.
          </p>
        </div>

        {/* Allows for the download and opening the resume in a new tab */}
        <div className="resume-actions">
          <a
            href={`${process.env.PUBLIC_URL}/resume.pdf`}
            download="Vasilios_Seitaridis_Resume.pdf"
            className="btn-download"
          >
            Download PDF
          </a>
          <a
            href={`${process.env.PUBLIC_URL}/resume.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-open"
          >
            Open Full Screen
          </a>
        </div>
      </div>

      {/* Displays the resume in an iframe */}
      <div className="pdf-container">
        <iframe
          src={`${process.env.PUBLIC_URL}/resume.pdf#view=FitH`}
          title="Professional Resume PDF"
          loading="lazy"
        />
      </div>
    </section>
  );
}
