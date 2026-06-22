import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a href="https://www.linkedin.com/in/zaidshafi/" target="_blank" rel="noreferrer" data-cursor="disable">
                LinkedIn — zaidshafi
              </a>
            </p>
            <h4>Education</h4>
            <p>B.E. Computer Science & Engineering — 2018–2022</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a href="https://www.linkedin.com/in/zaidshafi/" target="_blank" rel="noreferrer" data-cursor="disable" className="contact-social">
              LinkedIn <MdArrowOutward />
            </a>
            <a href="mailto:zaidshafi71@gmail.com" data-cursor="disable" className="contact-social">
              Email <MdArrowOutward />
            </a>
            <a href="tel:+919682391066" data-cursor="disable" className="contact-social">
              +91 96823 91066 <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Zaid Bin Shafi</span>
            </h2>
            <h5>
              <MdCopyright /> 2025
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
