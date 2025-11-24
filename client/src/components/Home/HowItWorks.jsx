// client/src/components/Home/HowItWorks.jsx
import { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Container, Row, Col } from "react-bootstrap";
import "../../styles/Home.css";
import howImage from "/assets/how-it-works.jpg"; // <-- replace with your image

function HowItWorks() {

  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: false,
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [controls, inView]);

  const slideRight = {
    hidden: { opacity: 0, x: 40, scale: 0.97 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    },
  };

  const textContainer = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.18 },
    },
  };

  const textItem = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="how-section py-5" ref={ref}>
      <Container>

        {/* Heading */}
        <motion.div
          initial="hidden"
          animate={controls}
          variants={textContainer}
          className="text-center mb-5"
        >
          <motion.h2 variants={textItem} className="fw-bold">
            How It Works
          </motion.h2>

          {/* Underline */}
          <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="about-underline"
            />

          <motion.p variants={textItem} className="text-muted lead">
            HifzTrack makes daily Hifz management effortless, structured, and fully organized.
          </motion.p>
        </motion.div>

        <Row className="align-items-center steps">
          {/* LEFT TEXT */}
          <Col md={7}>
            <motion.div
              initial="hidden"
              animate={controls}
              variants={textContainer}
            >
              <motion.h4 variants={textItem} className="fw-semibold mb-3">
                Simple Steps for Teachers & Students
              </motion.h4>

              <motion.p variants={textItem} className="text-muted">
                <strong>1. Add a student</strong> — Create a profile and assign their starting Surah
                or Juz.
              </motion.p>

              <motion.p variants={textItem} className="text-muted">
                <strong>2. Record daily sabaq</strong> — Log each lesson within seconds so
                progress stays accurate and up to date.
              </motion.p>

              <motion.p variants={textItem} className="text-muted">
                <strong>3. Track revision</strong> — Students can clearly see what to revise
                and stay consistent.
              </motion.p>

              <motion.p variants={textItem} className="text-muted">
                HifzTrack keeps everything stored, organized, and accessible — so you focus on
                memorization, not paperwork.
              </motion.p>
            </motion.div>
          </Col>

          {/* RIGHT IMAGE */}
          <Col md={5} className="text-center mt-4 mt-md-0">
            <motion.img
              src={howImage}
              alt="How it works"
              className="how-image img-fluid rounded-4 shadow-lg"
              initial="hidden"
              animate={controls}
              variants={slideRight}
              whileHover={{
                scale: 1.03,
                y: -2,
                boxShadow: "0px 6px 20px rgba(0, 0, 0, 0.12)",
                transition: { duration: 0.35, ease: "easeOut" },
              }}
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default HowItWorks;