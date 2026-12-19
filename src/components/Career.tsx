import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Analytics Intern</h4>
                <h5>Persist</h5>
              </div>
              <h3>Jun 2026 – Nov 2026</h3>
            </div>
            <p>
              Worked on real-world data cleaning, exploratory data analysis, and
              building actionable reports and visualizations to support team
              decision-making.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science &amp; Engineering</h4>
                <h5>Undergraduate Student</h5>
              </div>
              <h3>2023 – 2027</h3>
            </div>
            <p>
              Pursuing B.Tech in CSE (graduating 2027) with a strong focus on
              data analytics, SQL, Python, and end-to-end analytical problem
              solving.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
