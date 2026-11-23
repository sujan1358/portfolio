import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> Experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Higher Secondary Education</h4>
                <h5>Schooling, Tiruppur</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Completed secondary education in Tiruppur with focus in Computer Science
              and Mathematics, developing passion and foundation for software systems.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Sc. Software Systems</h4>
                <h5>Kongu Engineering College</h5>
              </div>
              <h3>2022 - 2025</h3>
            </div>
            <p>
              Studying Software Systems with in-depth coursework across Object-Oriented
              Programming, Data Structures, Algorithms in C & Java, Database Systems,
              and modern Software Development practices.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer</h4>
                <h5>Projects & Open Source</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Designing and building responsive web applications and backend systems using
              JavaScript, Node.js, and Python while expanding skills in full stack software engineering.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
