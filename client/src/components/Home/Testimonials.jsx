// client/src/components/Home/Testimonials.jsx
import { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Container, Carousel } from "react-bootstrap";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import "../../styles/Home.css";

function Testimonials() {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: false,
  });

  useEffect(() => {
    controls.start(inView ? "visible" : "hidden");
  }, [inView, controls]);

  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };
  // const testimonialData = [
//     {
//       name: "Ustad Ahmed",
//       role: "Hifz Teacher • 12 years experience",
//       feedback:
//         "HifzTrack has made managing my students so much easier. Tracking sabaq and revisions is now accurate and stress-free.",
//       img: "https://i.pravatar.cc/100?img=12",
//     },
//     {
//       name: "Fatima",
//       role: "Parent",
//       feedback:
//         "My daughter stays motivated because she can SEE her progress. This app has truly brought consistency to her Hifz.",
//       img: "https://i.pravatar.cc/100?img=32",
//     },
//     {
//       name: "Zaid",
//       role: "Hifz Student",
//       feedback:
//         "Using HifzTrack makes me feel organised. I know what I revised yesterday and what I need to do today.",
//       img: "https://i.pravatar.cc/100?img=48",
//     },
//   ];
  const testimonials = [
    {
      name: "Ustadh Abdullah",
      text: "HifzTrack has redefined how I monitor my students’ sabaq and revisions. Structured, consistent, and incredibly helpful.",
      rating: 5,
    },
    {
      name: "Parent of Student",
      text: "For the first time, I can clearly track my child's daily progress. The app is easy to use and very insightful.",
      rating: 5,
    },
    {
      name: "Hifz Student",
      text: "The daily consistency feature helped me improve my revision and discipline. A must-have for all Hifz students.",
      rating: 5,
    },
  ];

  return (
    <section className="testimonials-premium" ref={ref}>
      <div className="overlay"></div>

      <Container className="text-center position-relative">

        {/* Heading */}
        <motion.div variants={fadeUp} initial="hidden" animate={controls}>
          <h2 className="fw-bold text-white">What Users Say</h2>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6 }}
            className="about-underline-light"
          />
        </motion.div>

        {/* Carousel */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={controls}
          className="mt-5"
        >
          <Carousel
            indicators={false}
            interval={5000}
            prevIcon={
              <span className="carousel-arrow">
                <ChevronLeft size={38} />
              </span>
            }
            nextIcon={
              <span className="carousel-arrow">
                <ChevronRight size={38} />
              </span>
            }
          >
            {testimonials.map((t, idx) => (
              <Carousel.Item key={idx}>
                <div className="testimonial-glass mx-auto p-4 p-md-5 rounded-4">
                  
                  {/* Stars */}
                  <div className="mb-3">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={22} className="star-icon" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="testimonial-text">
                    “{t.text}”
                  </p>

                  {/* Name */}
                  <h6 className="mt-3 fw-semibold text-white">{t.name}</h6>
                </div>
              </Carousel.Item>
            ))}
          </Carousel>
        </motion.div>

      </Container>
    </section>
  );
}

export default Testimonials;
