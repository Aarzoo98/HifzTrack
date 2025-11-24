// client/src/components/Footer.jsx
import { Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { motion } from "framer-motion";
import "./Footer.css";

// Overall footer animation
const footerVariants = {
  hidden: { opacity: 0, scale: 0.98, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

// Stagger parent
const sectionGroupVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
    },
  },
};

// Each column animation
const sectionItemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// Bottom credits animation
const bottomVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

function Footer() {
  return (
    <motion.footer
      variants={footerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ amount: 0.4 }}   // animate every time it's 40% visible
      className="footer-section pt-5 pb-4"
    >
      <Container>
        
        {/* Column Group */}
        <motion.div
          variants={sectionGroupVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.4 }}
        >
          <Row className="gy-4">

            {/* Brand + About */}
            <motion.div variants={sectionItemVariants} className="col-12 col-md-4">
              <h4 className="footer-logo mb-3">HifzTrack</h4>
              <p className="footer-text">
                Helping students, parents & teachers manage Hifz progress with
                clarity, consistency and excellence.
              </p>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={sectionItemVariants} className="col-6 col-md-2">
              <h6 className="footer-heading">Quick Links</h6>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/register">Register</Link></li>
                <li><Link to="/login">Login</Link></li>
              </ul>
            </motion.div>

            {/* Features */}
            <motion.div variants={sectionItemVariants} className="col-6 col-md-3">
              <h6 className="footer-heading">Features</h6>
              <ul className="footer-links">
                <li><a href="#how">Daily Tracking</a></li>
                <li><a href="#reports">Progress Reports</a></li>
                <li><a href="#reminders">Smart Reminders</a></li>
              </ul>
            </motion.div>

            {/* Contact */}
            <motion.div variants={sectionItemVariants} className="col-12 col-md-3">
              <h6 className="footer-heading">Contact</h6>

              <p className="footer-contact">
                <Mail size={16} className="me-2" />
                support@hifztrack.com
              </p>
              <p className="footer-contact">
                <MapPin size={16} className="me-2" />
                Mangalore, India
              </p>

              <div className="footer-social mt-3 d-flex gap-3">
                <motion.a whileHover={{ y: -3 }} href="#"><Facebook size={18} /></motion.a>
                <motion.a whileHover={{ y: -3 }} href="#"><Instagram size={18} /></motion.a>
                <motion.a whileHover={{ y: -3 }} href="#"><Twitter size={18} /></motion.a>
                <motion.a whileHover={{ y: -3 }} href="#"><Linkedin size={18} /></motion.a>
              </div>
            </motion.div>

          </Row>
        </motion.div>

        {/* Divider */}
        <div className="footer-divider mt-4 mb-3"></div>

        {/* Bottom */}
        <motion.div
          variants={bottomVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.4 }}
          className="text-center"
        >
          <div className="footer-mini-divider mx-auto my-2"></div>

          <p className="footer-copy m-0">
            © {new Date().getFullYear()} HifzTrack — All rights reserved.
          </p>

          <p className="footer-copy m-0 mt-1">
            Made with ❤️ by Aarzoo
          </p>

          {/* Keep your fadeUp glow effect in CSS */}
          <p className="footer-quote mt-2 fst-italic">
            “And We have certainly made the Qur’an easy for remembrance, so is there anyone who will remember?” <br/> ~ Qur'an 54:17
          </p>
        </motion.div>

      </Container>
    </motion.footer>
  );
}

export default Footer;
