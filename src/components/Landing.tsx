import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              NASRIN
              <br />
              <span>PHERDOWSI</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>Data Analyst</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">CS Undergrad '27</div>
              <div className="landing-h2-2">Python • SQL • Power BI</div>
            </h2>
            <h2>
              <div className="landing-h2-info">CS Undergrad '27</div>
              <div className="landing-h2-info-1">Python • SQL • Power BI</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
