// client/src/components/Home/WhyChooseUs.jsx
import { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Container, Row, Col } from "react-bootstrap";
import { CheckCircle, BarChart, Users, Calendar } from "lucide-react";
import "../../styles/Home.css";

function WhyChoose() {

  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: false,
  });

  useEffect(() => {
    controls.start(inView ? "visible" : "hidden");
  }, [inView, controls]);

  // Stagger parent
  const cardContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  // Individual card animation
  const cardItem = {
    hidden: { opacity: 0, y: 20, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  // Mapped data for cards
  const whyData = [
    {
      icon: <CheckCircle size={40} className="mb-3 icon-theme" />,
      title: "Accurate Tracking",
      desc: "Every sabaq, revision, and correction stored securely and cleanly.",
    },
    {
      icon: <BarChart size={40} className="mb-3 icon-theme" />,
      title: "Clear Progress Insights",
      desc: "Students and parents can see improvement and consistency at a glance.",
    },
    {
      icon: <Users size={40} className="mb-3 icon-theme" />,
      title: "Teacher-Friendly",
      desc: "Designed with real Hifz classes in mind — simple, fast, intuitive.",
    },
    {
      icon: <Calendar size={40} className="mb-3 icon-theme" />,
      title: "Daily Consistency",
      desc: "Helps students stay motivated and organized throughout their journey.",
    },
  ];

  return (
    <section className="why-section py-5" ref={ref}>
      <Container>

        {/* Heading */}
        <motion.div
          initial="hidden"
          animate={controls}
          variants={cardContainer}
          className="text-center mb-4 mb-md-5"
        >
          <motion.h2 variants={cardItem} className="fw-bold">
            Why Choose HifzTrack?
          </motion.h2>

          {/* Underline */}
          <motion.div
           initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="about-underline"
          />

          <motion.p variants={cardItem} className="text-muted lead mt-3">
            A platform crafted with care to support teachers, students, and institutions.
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div initial="hidden" animate={controls} variants={cardContainer}>
          <Row className="gy-4">
            {whyData.map((item, index) => (
              <Col md={3} sm={6} key={index}>
                <motion.div
                  variants={cardItem}
                  whileHover={{
                    scale: 1.04,
                    boxShadow: "0px 8px 32px rgba(0,0,0,0.15)",
                  }}
                  className="why-card p-4 text-center rounded-4 shadow-sm h-100 d-flex flex-column justify-content-start align-items-center"
                >
                  {item.icon}
                  <h5 className="fw-semibold">{item.title}</h5>
                  <p className="text-muted small">{item.desc}</p>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

      </Container>
    </section>
  );
}

export default WhyChoose;