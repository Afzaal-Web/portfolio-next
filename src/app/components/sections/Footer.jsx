import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { personalInfo, navLinks, socialLinks } from "../../data/personal";

const socialIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  email: FiMail,
};

function Footer() {
  return (
    <footer className="footer-section">
      <div className="container-custom">
        <div className="footer-bottom">
          <p>
            {personalInfo.copyright} &copy; {personalInfo.year}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
