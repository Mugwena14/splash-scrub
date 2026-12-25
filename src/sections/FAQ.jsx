import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import '../FAQ.css'
import faqs from '../data/faqs.js'

function FAQItem({ faq }) {
  const [isOpen, setIsOpen] = useState(false)
  const answerId = `answer-${faq.id}`

  return (
    <article className={`faq-item${isOpen ? ' is-open' : ''}`}>
      <h3>
        <button
          className="faq-question"
          type="button"
          aria-expanded={isOpen}
          aria-controls={answerId}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span>{faq.question}</span>
          <ChevronDown aria-hidden="true" />
        </button>
      </h3>
      <div className="faq-answer" id={answerId} hidden={!isOpen}>
        <p>{faq.answer}</p>
      </div>
    </article>
  )
}

function FAQ() {
  const midpoint = Math.ceil(faqs.length / 2)
  const columns = [faqs.slice(0, midpoint), faqs.slice(midpoint)]

  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-title">
      <div className="faq-inner">
        <h2 id="faq-title">Frequently Asked Questions</h2>
        <div className="faq-grid">
          {columns.map((column, index) => (
            <div className="faq-column" key={`faq-column-${index}`}>
              {column.map((faq) => (
                <FAQItem faq={faq} key={faq.id} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
