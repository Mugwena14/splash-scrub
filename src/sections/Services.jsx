import '../Services.css'
import services from '../data/services.js'

function Services() {
  return (
    <section className="services-section" id="services" aria-labelledby="services-title">
      <div className="services-inner">
        <div className="services-heading">
          <h2 id="services-title">Services</h2>
          <p>Careful, convenient cleaning for your car, home, and workplace.</p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <a className="service-card" href="#contact" key={service.id}>
              <img src={service.image} alt={service.alt} />
              <span>{service.title}</span>
            </a>
          ))}
        </div>
        <a className="services-link" href="#contact">Book a service <span aria-hidden="true">&#8594;</span></a>
      </div>
    </section>
  )
}

export default Services
