// client/src/components/Home/ContactSection.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";

function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });

  const validate = () => {
    if (!form.name.trim()) return "Please enter your name.";
    if (!form.email.trim()) return "Please enter your email.";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) return "Please enter a valid email address.";
    if (!form.message.trim()) return "Please write your message.";
    return "";
  };

  const handleChange = (e) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", text: "" });

    const err = validate();
    if (err) {
        toast.error(err);
        return;
    }

    try {
        const res = await fetch("http://localhost:3000/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        });

        const data = await res.json();

        if (!res.ok) {
        toast.error(data.message || "Something went wrong.");
        return;
        }

        toast.success("Thanks — your feedback was received!");
        setForm({ name: "", email: "", message: "" });

    } catch (error) {
        toast.error("Server error — try again later.");
    }
  };


  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <motion.section
      className="contact-section compact"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.25 }}
      variants={variants}
    >
      <Container>
        <Row className="align-items-start">

          {/* LEFT: Heading + Description */}
          <Col md={5} className="left-card mb-4 mb-md-0 text-md-start text-center">
            <h2 className="fw-bold">Have Feedback? Get in Touch</h2>
            <div className="about-underline" style={{ marginTop: 10 }} />
            <p className="text-muted mt-3 pe-md-3">
              Suggestions, bug reports, or new ideas — we’d love to hear from you.
              Help us improve HifzTrack and make it better for everyone.
            </p>
          </Col>

          {/* RIGHT: FORM */}
          <Col md={7}>
            {status.type === "error" && (
              <Alert variant="danger" className="mb-3">
                {status.text}
              </Alert>
            )}
            {status.type === "success" && (
              <Alert variant="success" className="mb-3">
                {status.text}
              </Alert>
            )}

            <Form onSubmit={handleSubmit} noValidate className="contact-card p-4 rounded-4 shadow-sm">

              {/* Name + Email side-by-side */}
              <Row className="g-3 mb-3">
                <Col xs={12} sm={6}>
                  <Form.Group controlId="contactName">
                    <Form.Label className="visually-hidden">Name</Form.Label>
                    <Form.Control
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                    />
                  </Form.Group>
                </Col>

                <Col xs={12} sm={6}>
                  <Form.Group controlId="contactEmail">
                    <Form.Label className="visually-hidden">Email</Form.Label>
                    <Form.Control
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Email address"
                    />
                  </Form.Group>
                </Col>
              </Row>

              {/* Message */}
              <Form.Group className="mb-3" controlId="contactMessage">
                <Form.Label className="visually-hidden">Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your feedback..."
                />
              </Form.Group>

              {/* Footer: small text + button */}
              <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
                <small className="text-muted">
                  We’ll never share your email.
                </small>

                <Button type="submit" variant="primary">
                  Send Feedback
                </Button>
              </div>

            </Form>
          </Col>
        </Row>
      </Container>
    </motion.section>
  );
}

export default ContactSection;
