// client/src/components/Home/AboutSection.jsx
import { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Container, Row, Col } from "react-bootstrap";
import "../../styles/Home.css";
import aboutImage from "/assets/quran-image2.jpg";

function AboutSection() {

    const controls = useAnimation();
    const [ref, inView] = useInView({
        threshold: 0.2, // triggers when 20% of section is visible
        triggerOnce: false, // this ensures it animates every time
    });

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        } else {
            controls.start("hidden");
        }
    }, [controls, inView]);

    // Animation variants
    // const fadeUp = {
    //     hidden: { opacity: 0, y: 20 },
    //     visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
    // };

    const slideLeft = {
        hidden: { opacity: 0, x: -30, scale: 0.97 },
        visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
    };

    // const slideRight = {
    //     hidden: { opacity: 0, x: 60 },
    //     visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut", delay: 0.4 } },
    // };

    const textContainer = {
        hidden: {},
        visible: {
        transition: {
            staggerChildren: 0.18, // delay between each paragraph
        },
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
    <section className="about-section py-5" ref={ref}>
      <Container>
        <motion.div
          initial="hidden"
          animate={controls}
          variants={textContainer}
          className="text-center mb-5"
        >  
            <motion.h2 
                variants={textItem}
                className="fw-bold"
            >
                About HifzTrack
            </motion.h2>
            {/* Animated subtle divider */}
            <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="about-underline"
            >
            </motion.div>
            <motion.p 
                variants={textItem}
                className="text-muted text-center lead"
            >
            Designed for teachers and students of Hifz, HifzTrack simplifies daily memorization 
            management and progress tracking — helping every learner stay consistent on their 
            journey with the Qur’an.
            </motion.p>
        </motion.div>

        <Row className="align-items-center">
          <Col md={5} className="mb-4 mb-md-0">
            <motion.img
              src={aboutImage}
              alt="Quran"
              className="img-fluid rounded-4 shadow-lg about-image"
              initial="hidden"
              animate={controls}
              variants={slideLeft}
              whileHover={{
                scale: 1.03,
                y: -2,
                boxShadow: "0px 6px 20px rgba(0, 0, 0, 0.12)",
                transition: { duration: 0.35, ease: "easeOut" },
              }}
            />
          </Col>

          <Col md={7} className="about-text">
            <motion.div
              initial="hidden"
              animate={controls}
              variants={textContainer}
            >
                <motion.h4
                    variants={textItem}
                    className="fw-semibold mb-3"
                >
                    A Modern Tool for Sacred Learning
                </motion.h4>
                <motion.p variants={textItem} className="text-muted">
                    HifzTrack is built to bring structure and ease to memorization.
                    It allows teachers to record daily lessons, monitor revision,
                    and encourage steady progress — all in one place.
                </motion.p>

                <motion.p variants={textItem} className="text-muted">
                    Whether you teach a few students or an entire class, HifzTrack
                    helps you stay organized, connected, and focused on what truly
                    matters — <strong>the memorization of the Qur’an.</strong>
                </motion.p>

                <motion.p variants={textItem} className="text-muted">
                    With its clean and simple design, HifzTrack eliminates the
                    hassle of manual tracking. Teachers can log lesson updates
                    within seconds, while students gain a clear view of their
                    journey — inspiring consistency and motivation every day.
                </motion.p>

                <motion.p variants={textItem} className="text-muted">
                    The platform is thoughtfully crafted to support both individual
                    learners and institutions, ensuring that memorization progress
                    is transparent, traceable, and spiritually fulfilling for
                    everyone involved.
                </motion.p>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default AboutSection;
