import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "AI Ticket Automation",
    category: "Support Operations · Magicpin",
    tools: "GenAI (Claude, DeepSeek), Voice Bot, Bot Scripting — 20%→85% automation, ops workload ÷4",
    image: "/images/project_automation.png",
    link: "https://linkedin.com/in/zaidshafi",
  },
  {
    title: "AI Reporting Pipeline",
    category: "Analytics Infrastructure · Magicpin",
    tools: "Claude + DeepSeek + Power BI + Looker — 2 days → 4 hours, 40% manual effort eliminated",
    image: "/images/project_pipeline.png",
    link: "https://linkedin.com/in/zaidshafi",
  },
  {
    title: "GTM Roadmap & KPI Dashboard",
    category: "Product Discovery · Zomato",
    tools: "Demand modelling across 12 markets, 8 city-level KPI dashboard — +12% campaign conversion uplift",
    image: "/images/project_gtm.png",
    link: "https://linkedin.com/in/zaidshafi",
  },
  {
    title: "SaaS Business Case",
    category: "Revenue Strategy · Ganjean",
    tools: "3-scenario revenue model, pricing KPI dashboards, 6-segment competitive analysis — +15% Q1 revenue",
    image: "/images/project_saas.png",
    link: "https://linkedin.com/in/zaidshafi",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex = currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex = currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>My <span>Work</span></h2>
        <div className="carousel-wrapper">
          <button className="carousel-arrow carousel-arrow-left" onClick={goToPrev} aria-label="Previous project" data-cursor="disable">
            <MdArrowBack />
          </button>
          <button className="carousel-arrow carousel-arrow-right" onClick={goToNext} aria-label="Next project" data-cursor="disable">
            <MdArrowForward />
          </button>
          <div className="carousel-track-container">
            <div className="carousel-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number"><h3>0{index + 1}</h3></div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">{project.category}</p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Impact</span>
                          <p>{project.tools}</p>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage image={project.image} alt={project.title} link={project.link} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button key={index} className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""}`} onClick={() => goToSlide(index)} aria-label={`Go to project ${index + 1}`} data-cursor="disable" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
