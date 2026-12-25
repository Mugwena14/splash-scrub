import '../About.css'
import aboutCarImage from '../assets/images/about-car-detailing.webp'

function About() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-inner">
        <img
          className="about-image"
          src={aboutCarImage}
          alt="Detailer polishing the hood of a blue car in a driveway"
        />
        <div className="about-copy">
          <h2 id="about-title">About Us</h2>
          <p>
            Splash and Scrub brings car detailing, home scrubbing, and office
            cleaning to you. Get your vehicle and everyday spaces cared for
            without spending your day travelling between services.
          </p>
          <p>
            Whether we are freshening up your car, home, or workplace, our goal
            is thoughtful, detail-focused cleaning that fits around your day.
            You can stay focused on work, relax, or spend time with the people
            who matter while we take care of the cleaning.
          </p>
          <a className="about-link" href="#contact">Learn more <span aria-hidden="true">&#8594;</span></a>
        </div>
      </div>
    </section>
  )
}

export default About
