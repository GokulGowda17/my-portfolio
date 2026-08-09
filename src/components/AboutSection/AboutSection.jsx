import './AboutSection.css';

function AboutSection() {
  return (
    <section id='about' className='about-section'>
      <div className='about-wrapper container'>
        <div className='about-image'>
          <img src='/profile.png' alt='Gokul' />
        </div>
        <div className='about-copy'>
          <h1>About Me</h1>
          <p>Hi!! I'm Gokul, a developer based in India with big dreams and growing skills.</p>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
