import React from 'react';

const About = () => {
  return (
    <section id="about">
      <h2 className="section-title">About Me</h2>
      <div style={{ maxWidth: '800px', fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
        <p style={{ marginBottom: '1.5rem' }}>
          I am a passionate developer focused on resolving complex technical challenges and translating ideas into clean, functional architecture. My development ethos revolves around writing optimized code and ensuring intuitive UX choices.
        </p>
        <p>
          With core knowledge spanning both frontend client layouts and backend configurations, I focus on building robust end-to-end applications that scale effortlessly.
        </p>
      </div>
    </section>
  );
};

export default About;