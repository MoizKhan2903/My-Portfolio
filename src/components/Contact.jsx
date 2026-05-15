import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);

    setStatus('Sending...');

    try {
      // REPLACE 'YOUR_FORMSPREE_FORM_ID' with your real ID from Formspree Dashboard
      const response = await fetch('https://formspree.io/f/xaqvgzkb', {
        method: 'POST',
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus('SUCCESS');
        form.reset();
      } else {
        setStatus('ERROR');
      }
    } catch (error) {
      setStatus('ERROR');
    }
  };

  return (
    <section id="contact">
      <h2 className="section-title">Get In Touch</h2>
      <div className="contact-container">
        <div className="contact-info">
          <h3>let's connect</h3>
          <p>Feel free to reach out via email or connect with me across my professional handles.</p>
          <div className="info-links">
            <p>📧 <span>+91 6267799311</span></p>
            <p>📧 <span>khanmoizmk03@gmail.com</span></p>
            <p>🔗 <a href="https://www.linkedin.com/in/moiz-khan-b03b81313/" target="_blank" rel="noreferrer">LinkedIn Profile</a></p>
            <p>🐙 <a href="https://github.com/Moizkhan2903" target="_blank" rel="noreferrer">GitHub Profile</a></p>
          </div>
        </div>

        <form className="glass-card contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" name="name" id="name" required placeholder="John Doe" />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" name="email" id="email" required placeholder="john@example.com" />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea name="message" id="message" rows="5" required placeholder="Your message here..."></textarea>
          </div>
          
          <button 
            type="submit" 
            className="btn btn-primary" 
            disabled={status === 'Sending...'}
            style={{width: '100%', justifyContent: 'center'}}
          >
            {status === 'Sending...' ? 'Sending...' : 'Send Message'}
          </button>

          {/* Feedback Messages */}
          {status === 'SUCCESS' && (
            <p className="form-status success-msg">Thanks! 😎 Your message has been sent successfully.</p>
          )}
          {status === 'ERROR' && (
            <p className="form-status error-msg">Oops! 😢 There was a problem submitting your form. Please try again.</p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;