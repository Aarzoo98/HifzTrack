// client/src/components/Home/HeroSection.jsx
import { Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import "../../styles/Home.css";

function HeroSection() {
  const ref = useRef(null);

  // Detect when hero enters viewport (every time)
  const isInView = useInView(ref, {
    once: false,       // animate on every scroll back
    amount: 0.4,       // triggers when 40% is visible
  });
  return (
    <section className="hero-premium">
      <div className="hero-overlay"></div>

      {/* Animated Wrapper */}
      <motion.div
        ref={ref}
        className="w-100"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >

        <Container className="hero-content text-center">
            <h1 className="display-4 fw-bold mb-3">Welcome to HifzTrack</h1>

            <p className="lead mb-4">
            A simple and organized way to track Hifz progress for students.
            </p>

            <div>
            <Button as={Link} to="/register" variant="primary" size="lg" className="me-md-3 mb-2">
                Register a Student
            </Button>

            <Button as={Link} to="/students" variant="outline-light" size="lg" className="ms-md-3 mb-2">
                View Students
            </Button>
            </div>
        </Container>
      </motion.div>
    </section>
  );
}

export default HeroSection;
