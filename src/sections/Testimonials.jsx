import '../Testimonials.css'
import { Star } from 'lucide-react'
import testimonials from '../data/testimonials.js'

function Testimonials() {
  return (
    <section className="testimonials-section" id="testimonials" aria-labelledby="testimonials-title">
      <div className="testimonials-inner">
        <h2 id="testimonials-title">Testimonials</h2>
        <div
          className="testimonials-grid"
          aria-label="Customer testimonials. Scroll horizontally to view each review."
          tabIndex={0}
        >
          {testimonials.map((testimonial) => (
            <article className="testimonial-card" key={testimonial.id}>
              <div className="testimonial-stars" aria-hidden="true">
                {Array.from({ length: 5 }, (_, index) => <Star key={index} />)}
              </div>
              <p className="testimonial-quote">&#8220;{testimonial.quote}&#8221;</p>
              <span className="testimonial-name">{testimonial.name}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
