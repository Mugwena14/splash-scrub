import '../Portfolio.css'
import portfolioItems from '../data/portfolio.js'

function Portfolio() {
  return (
    <section className="portfolio-section" id="portfolio" aria-labelledby="portfolio-title">
      <div className="portfolio-inner">
        <div className="portfolio-heading">
          <h2 id="portfolio-title">Portfolio</h2>
          <a href="#contact">View more <span aria-hidden="true">&#8594;</span></a>
        </div>
        <div className="portfolio-grid">
          {portfolioItems.map((item) => (
            <figure className="portfolio-card" key={item.id}>
              <img src={item.image} alt={item.alt} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio
