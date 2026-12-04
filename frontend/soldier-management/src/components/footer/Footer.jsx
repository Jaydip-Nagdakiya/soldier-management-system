import { NavLink } from "react-router-dom";
import "./Footer.css";
import {menuItems, socialLinks} from "../../data/footerData";

function Footer() {
  return (
    <footer className="footer-section text-white pt-4 pb-3 mt-auto">
      <div className="container">
        <div className="row text-md-start text-center">
          <div className="col-md-3 col-xl-3 mb-4 ">
            <h5 className="footer-heading">About Project</h5>
            <p className="footer-text">
              Army Management System helps in managing soldier profiles, leaves,
              and communication with admin.
            </p>
          </div>

          <div className="col-md-3  col-xl-3 mb-4">
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="list-unstyled">
              {menuItems.map((item) => (
                <li key={item.path}>
                  <NavLink className="footer-link mb-2" to={item.path}>
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-md-3 col-xl-3 mb-4">
            <h5 className="footer-heading">Developed By</h5>
            <p className="footer-text mb-1">Jaydip Nagdakiya</p>
            <p className="footer-text">jaydip@example.com</p>
          </div>

          <div className="col-md-3 col-xl-3  mb-4 text-md-start text-center">
            <h5 className="footer-heading">Follow Us</h5>
            <div className="social-icons mt-2">
              {socialLinks.map((item) => (
                <a
                  key={item.icon}
                  className="social-icon"
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className={item.icon}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
        <hr style={{ borderColor: "rgba(255,255,255,0.1)" }} />
        <p className="text-center mb-0">
          &copy; 2025 Army Management System. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
