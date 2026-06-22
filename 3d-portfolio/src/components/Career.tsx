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
                <h4>Team Lead — Product</h4>
                <h5>Magicpin · Gurugram</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Owned product strategy and quarterly roadmap for support & ops.
              Shipped AI-powered features end-to-end — scaled ticket automation
              20%→85%, cutting resolution time 60% and ops workload by 4×.
              Deployed Voice Bot; reduced live-agent dependency 35%. Ran A/B
              experiments and cohort analyses; mentored a 4-member team.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Associate — Product</h4>
                <h5>Zomato · Gurugram</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Drove GTM roadmap alignment across 12 markets — contributed to
              12% campaign conversion uplift. Built real-time KPI dashboard
              tracking 8 city-level metrics used daily by senior leadership.
              Diagnosed platform issues via RCA, reducing downtime 20% and
              saving 15+ engineering hours per month.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Technical Program Manager</h4>
                <h5>Ganjean · J&K</h5>
              </div>
              <h3>2022–24</h3>
            </div>
            <p>
              Managed 5 concurrent projects across 3 departments — cut costs
              30% and delivery cycle time by 3 weeks through process
              standardisation. Launched KPI dashboards enabling a pricing
              strategy shift that expanded margin by ~18%.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.E. Computer Science</h4>
                <h5></h5>
              </div>
              <h3>2018–22</h3>
            </div>
            <p>
              Bachelor of Engineering in Computer Science & Engineering.
              Built a strong foundation in software systems and engineering
              problem-solving that underpins every product decision today.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
