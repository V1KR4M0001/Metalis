import { useEffect, useRef, useState } from 'react'
import whyImage from '../Assets1/gallery-marquee-07.webp'

const reasons = [
  {
    number: '01',
    title: '100% In-House',
    description: 'Every component is manufactured in our own facility, ensuring absolute quality control from raw material to finished product.',
    icon: 'facility',
  },
  {
    number: '02',
    title: 'German Precision',
    description: 'Operating with advanced European machinery to achieve 0.1mm accuracy across all modular systems.',
    icon: 'precision',
  },
  {
    number: '03',
    title: 'E0 Grade Materials',
    description: "We exclusively use internationally certified, eco-safe materials that protect your family's health and environment.",
    icon: 'materials',
  },
  {
    number: '04',
    title: 'End-to-End Service',
    description: 'From 3D spatial design to flawless installation by our trained technicians, we handle the entire lifecycle.',
    icon: 'service',
  },
]

function ReasonIcon({ name }) {
  return (
    <svg
      className="why-alufurn__icon"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === 'facility' && (
        <>
          <path d="M7 40V20l12 7V17l12 7V10h10v30H7Z" />
          <path d="M14 34h4m4 0h4m4 0h4M34 16h3m-3 6h3m-3 6h3" />
          <path d="M5 40h39" />
        </>
      )}
      {name === 'precision' && (
        <>
          <circle cx="24" cy="24" r="17" />
          <circle cx="24" cy="24" r="10" />
          <path d="M24 7v5m17 12h-5M24 41v-5M7 24h5m12-5v7l5 3" />
        </>
      )}
      {name === 'materials' && (
        <>
          <path d="m24 6 16 9v18l-16 9-16-9V15l16-9Z" />
          <path d="m8 15 16 9 16-9M24 24v18m-8-31 16 9v9" />
          <path d="m16 20 8-5 8 5" />
        </>
      )}
      {name === 'service' && (
        <>
          <path d="M8 38h32M12 38V21l12-10 12 10v17" />
          <path d="M19 38V26h10v12m-5-27v7m-17 5 5-4m22 0 5 4" />
          <path d="m19 21 3 3 7-7" />
        </>
      )}
    </svg>
  )
}

function WhyAlufurn() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(
    () => typeof window === 'undefined'
      || !('IntersectionObserver' in window)
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const section = sectionRef.current
    if (!section || !('IntersectionObserver' in window)) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.15 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      className={`why-alufurn${isVisible ? ' why-alufurn--visible' : ''}`}
      id="why-alufurn"
      ref={sectionRef}
      aria-labelledby="why-alufurn-title"
    >
      <div className="why-alufurn__inner">
        <header className="why-alufurn__heading">
          <p className="why-alufurn__eyebrow">
            <span aria-hidden="true" />
            Why ALUFURN
          </p>
          <div className="why-alufurn__title-row">
            <h2 id="why-alufurn-title">
              What Sets Us
              <br />
              <em>Apart.</em>
            </h2>
            <p>
              Thoughtful craftsmanship, precise engineering and attentive service
              in every detail.
            </p>
          </div>
        </header>

        <div className="why-alufurn__grid">
          <div className="why-alufurn__side why-alufurn__side--left">
          {reasons.map((reason, index) => (
            index < 2 && (
            <article
              className="why-alufurn__card"
              key={reason.number}
              style={{ '--card-index': index }}
            >
              <div className="why-alufurn__card-top">
                <span className="why-alufurn__number">{reason.number}</span>
                <ReasonIcon name={reason.icon} />
              </div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </article>
            )
          ))}
          </div>

          <div className="why-alufurn__visual">
            <div className="why-alufurn__visual-frame">
              <img src={whyImage} alt="Modern modular living interior" />
              <span className="why-alufurn__badge why-alufurn__badge--check" aria-label="Quality approved">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m6.5 12.5 3.5 3.5 7.5-8" />
                </svg>
              </span>
              <span className="why-alufurn__badge why-alufurn__badge--rating">100%</span>
            </div>
          </div>

          <div className="why-alufurn__side why-alufurn__side--right">
          {reasons.map((reason, index) => (
            index >= 2 && (
            <article
              className="why-alufurn__card"
              key={reason.number}
              style={{ '--card-index': index }}
            >
              <div className="why-alufurn__card-top">
                <span className="why-alufurn__number">{reason.number}</span>
                <ReasonIcon name={reason.icon} />
              </div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </article>
            )
          ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyAlufurn
