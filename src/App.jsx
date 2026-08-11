import "./App.css";
function App() {
  return (
    <div className="portfolio">

      {/* Navigation */}
      <nav className="navbar">
        <div className="logo">Ameen.</div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="intro">Hello, I'm</p>

          <h1>
            Mohammed Ameen
            <span> Shareef</span>
          </h1>

          <h2>AI & Data Science Student</h2>

          <p className="hero-description">
            Passionate about data, artificial intelligence, and building
            intelligent solutions that solve real-world problems.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary-btn">
              View My Projects
            </a>

            <a
              href="https://www.linkedin.com/in/mohammed-ameen-shareef-033a34379/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn secondary-btn"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-card">
          <div className="profile-circle">
            AI
          </div>
          <p>Artificial Intelligence</p>
          <p>& Data Science</p>
        </div>
      </section>

      {/* About Section */}
      
<section id="about" className="section">
  <div className="section-heading">
    <p>ABOUT ME</p>
    <h2>Turning curiosity into practical solutions.</h2>
  </div>

  <div className="about-content">

    <div className="about-text">
      <p>
        I'm Mohammed Ameen Shareef, a B.Tech Artificial Intelligence
        and Data Science student at B.S. Abdur Rahman Crescent Institute
        of Science and Technology.
      </p>

      <p>
        I enjoy working with data, building intelligent applications,
        and exploring how AI can be used to solve real-world problems.
        My current technical interests include Python, SQL, Excel,
        Power BI, data visualization, and machine learning.
      </p>

      <p>
        I'm continuously improving my technical and problem-solving
        skills through hands-on projects and practical learning.
        My goal is to build a strong career in the fields of
        Data Science, AI, and Data Analytics.
      </p>
    </div>

    <div className="about-highlight">

      <div>
        <strong>B.Tech</strong>
        <span>Artificial Intelligence & Data Science</span>
      </div>

      <div>
        <strong>2024–2028</strong>
        <span>Undergraduate Education</span>
      </div>

      <div>
        <strong>AI + Data</strong>
        <span>Areas I'm currently exploring</span>
      </div>

    </div>

  </div>
</section>
      {/* Skills Section */}
      <section id="skills" className="section">
        <div className="section-heading">
          <p>WHAT I WORK WITH</p>
          <h2>Technical Skills</h2>
        </div>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>Python</h3>
            <p>Fundamentals</p>
          </div>

          <div className="skill-card">
            <h3>SQL</h3>
            <p>Database & Querying</p>
          </div>

          <div className="skill-card">
            <h3>Excel</h3>
            <p>Data Analysis</p>
          </div>

          <div className="skill-card">
            <h3>Power BI</h3>
            <p>Business Intelligence</p>
          </div>

          <div className="skill-card">
            <h3>Data Visualization</h3>
            <p>Charts & Insights</p>
          </div>

          <div className="skill-card">
            <h3>Machine Learning</h3>
            <p>AI & ML Concepts</p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      
<section id="projects" className="section">
  <div className="section-heading">
    <p>MY WORK</p>
    <h2>Featured Projects</h2>
  </div>

  <div className="projects-grid">

    {/* Project 1 */}
    <div className="project-card">
      <div className="project-number">01</div>

      <h3>Intelligent Resume Screening</h3>

      <p>
        An AI-powered recruitment system that analyzes job descriptions
        and candidate resumes, then ranks candidates based on semantic
        similarity, keyword matching, and required skills.
      </p>

      <div className="project-tags">
        <span>Python</span>
        <span>Streamlit</span>
        <span>Scikit-learn</span>
        <span>NLP</span>
        <span>Plotly</span>
      </div>

      <div className="project-buttons">
        <a
          href="#"
          className="project-btn"
          onClick={(e) => e.preventDefault()}
        >
          View Project
        </a>

        <a
          href="#"
          className="project-btn secondary-project-btn"
          onClick={(e) => e.preventDefault()}
        >
          GitHub
        </a>
      </div>
    </div>


    {/* Project 2 */}
    <div className="project-card">
      <div className="project-number">02</div>

      <h3>Real-Time Age & Gender Detection</h3>

      <p>
        A computer vision application that uses a webcam to detect faces
        and predict estimated age ranges and gender in real time using
        pretrained deep-learning models.
      </p>

      <div className="project-tags">
        <span>Python</span>
        <span>OpenCV</span>
        <span>Computer Vision</span>
        <span>Deep Learning</span>
      </div>

      <div className="project-buttons">
        <a
          href="#"
          className="project-btn"
          onClick={(e) => e.preventDefault()}
        >
          View Project
        </a>

        <a
          href="#"
          className="project-btn secondary-project-btn"
          onClick={(e) => e.preventDefault()}
        >
          GitHub
        </a>
      </div>
    </div>

  </div>
</section>
      

      {/* Education Section */}
      
<section id="education" className="section">
  <div className="section-heading">
    <p>MY ACADEMIC JOURNEY</p>
    <h2>Education</h2>
  </div>

  <div className="education-card">
    <div className="education-year">
      2024 – 2028
    </div>

    <div className="education-details">
      <h3>
        B.Tech in Artificial Intelligence & Data Science
      </h3>

      <p>
        B.S. Abdur Rahman Crescent Institute of Science and
        Technology
      </p>

      <span>
        Undergraduate Student
      </span>
    </div>
  </div>
</section>
     

      {/* Contact Section */}
      
<section id="contact" className="contact-section">
  <p>GET IN TOUCH</p>

  <h2>Let's Connect.</h2>

  <p className="contact-description">
    I'm always interested in learning, building new projects,
    and connecting with people in AI, Data Science and Analytics.
  </p>

  <div className="hero-buttons">
    <a
      href="https://www.linkedin.com/in/mohammed-ameen-shareef-033a34379/"
      target="_blank"
      rel="noopener noreferrer"
      className="btn primary-btn"
    >
      LinkedIn
    </a>

    <a
       href="mailto:shareefmohammedameeen@gmail.com"
      className="btn secondary-btn"
    >
      Email Me
    </a>
  </div>
</section>
      

      {/* Footer */}
      <footer>
        <p>© 2026 Mohammed Ameen Shareef</p>
        <p>B.Tech AI & Data Science</p>
      </footer>

    </div>
  );
}

export default App;