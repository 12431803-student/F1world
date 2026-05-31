import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors]       = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim())    newErrors.name    = 'Name is required.';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Enter a valid email.';
    }
    if (!formData.topic)          newErrors.topic   = 'Please select a topic.';
    if (!formData.message.trim()) newErrors.message = 'Message cannot be empty.';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="contact-page">
      <h2>Contact Us</h2>
      <p className="subtitle">Got a question or want to share your F1 passion? Reach out!</p>

      <div className="contact-container">

        {/* Info panel */}
        <div className="contact-info">
          <h3>Get In Touch</h3>
          <p>
            F1 World is a fan-made platform dedicated to bringing you the latest from
            the pinnacle of motorsport. We love hearing from fellow F1 enthusiasts!
          </p>
          <div className="info-item">
            <span className="info-label">Email:</span>
            <span>info@f1world.com</span>
          </div>
          <div className="info-item">
            <span className="info-label">Twitter:</span>
            <span>@F1WorldApp</span>
          </div>
          <div className="info-item">
            <span className="info-label">Based in:</span>
            <span>Worldwide — just like F1!</span>
          </div>
        </div>

        {/* Form */}
        <div className="contact-form">
          {submitted ? (
            <div className="form-success">
              <h4>🏁 Message Sent!</h4>
              <p>Thanks, <strong>{formData.name}</strong>! We'll be in touch soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="e.g. Max Verstappen"
                  value={formData.name}
                  onChange={handleChange}
                />
                {errors.name && <span style={{ color: '#ff6b6b', fontSize: '0.85em' }}>{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="e.g. max@redbull.com"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && <span style={{ color: '#ff6b6b', fontSize: '0.85em' }}>{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="topic">Topic</label>
                <select
                  id="topic"
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                >
                  <option value="">Select a topic...</option>
                  <option value="general">General Inquiry</option>
                  <option value="feedback">Site Feedback</option>
                  <option value="standings">Standings / Results</option>
                  <option value="drivers">Drivers Info</option>
                  <option value="teams">Teams Info</option>
                  <option value="other">Other</option>
                </select>
                {errors.topic && <span style={{ color: '#ff6b6b', fontSize: '0.85em' }}>{errors.topic}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                />
                {errors.message && <span style={{ color: '#ff6b6b', fontSize: '0.85em' }}>{errors.message}</span>}
              </div>

              <button type="submit" className="btn-f1">Send Message</button>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};

export default Contact;
