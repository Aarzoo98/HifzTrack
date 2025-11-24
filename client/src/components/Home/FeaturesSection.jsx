// client/src/components/Home/FeaturesSection.jsx
import { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Container, Row, Col, Card } from "react-bootstrap";
import { CheckCircle, BarChart, Users, CloudUpload } from "lucide-react";
import "../../styles/Home.css";

function FeaturesSection() {
  // Animation controls
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: false, // animate every time it comes into view
  });

  // Ensure we call controls.start inside useEffect (after mount / when inView changes)
  useEffect(() => {
    if (inView) controls.start("visible");
    else controls.start("hidden");
  }, [inView, controls]);

  // Parent stagger animation
  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 },
    },
  };

  // Single card animation
  const cardItem = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const features = [
    {
      icon: <CheckCircle size={42} className="mb-3 icon-theme" />,
      title: "Student Progress",
      description: "Track daily lessons, revisions, and goals for each student.",
    },
    {
      icon: <BarChart size={42} className="mb-3 icon-theme" />,
      title: "Performance Insights",
      description: "Visualize improvement with progress charts and analytics.",
    },
    {
      icon: <Users size={42} className="mb-3 icon-theme" />,
      title: "Teacher Friendly",
      description: "Simple dashboard for teachers to manage multiple students easily.",
    },
    {
      icon: <CloudUpload size={42} className="mb-3 icon-theme" />,
      title: "Cloud-Based",
      description: "Access and update student records anytime, anywhere.",
    },
  ];

  return (
    <motion.section
      ref={ref}
      className="features-section py-5 text-center"
      initial="hidden"
      animate={controls}
      variants={container}
    >
      <Container>
        {/* Section Heading */}
        <motion.h2 variants={cardItem} className="mb-5 fw-bold">
          Why Use HifzTrack?
        </motion.h2>

        <Row className="gy-4">
          {features.map((feature, index) => (
            <Col xs={12} sm={6} md={3} key={index}>
              <motion.div variants={cardItem} className="h-100 d-flex flex-column">
                <Card className="feature-card p-4 mb-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    {feature.icon}
                    <h5 className="mt-2">{feature.title}</h5>
                    <p>{feature.description}</p>
                  </div>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </motion.section>
  );
}

export default FeaturesSection;
