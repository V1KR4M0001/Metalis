import { useEffect, useRef, useState } from 'react'
import kitchenIsland from '../Assets1/kitchen-island-poster.webp'
import kitchenInterior from '../Assets1/kitchen-interior-poster.webp'
import kitchenGranite from '../Assets1/kitchen-granite-poster.webp'

const projects = [
  {
    number: '01',
    category: 'Residential / Kitchens',
    name: 'A brighter everyday',
    description: 'Clean-lined cabinetry and a generous island bring the home together.',
    image: kitchenIsland,
    alt: 'Bright white kitchen with a large central island and contemporary cabinetry',
  },
  {
    number: '02',
    category: 'Bespoke / Kitchen interiors',
    name: 'Made for living',
    description: 'Thoughtful storage and considered finishes, made to feel at home.',
    image: kitchenInterior,
    alt: 'Light-filled kitchen with tailored white cabinetry and dark stone counters',
  },
  {
    number: '03',
    category: 'Materials / Detail',
    name: 'Details that define',
    description: 'A refined mix of stone, clean lines and soft light gives this space its character.',
    image: kitchenGranite,
    alt: 'Refined kitchen with dark granite counters and bright cabinetry',
  },
]

function OurWork() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(
    () => typeof window === 'undefined'
      || !('IntersectionObserver' in window)
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const section = sectionRef.current
    if (!section || !('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      className={`our-work${isVisible ? ' our-work--visible' : ''}`}
      id="projects"
      ref={sectionRef}
      aria-labelledby="our-work-title"
    >
      <div className="our-work__inner">
        <header className="our-work__heading">
          <p className="our-work__eyebrow">
            <span aria-hidden="true" />
            Our Work
          </p>
          <div className="our-work__title-row">
            <h2 id="our-work-title">
              Projects We&apos;re
              <br />
              <em>Proud Of.</em>
            </h2>
            <p>
              From single luxury residences to large developer contracts —
              precision aluminium interiors, delivered on time.
            </p>
          </div>
        </header>

        <div className="our-work__grid">
          {projects.map((project, index) => (
            <article
              className={`work-card${index === 0 ? ' work-card--featured' : ''}`}
              key={project.number}
              style={{ '--card-index': index }}
            >
              <div className="work-card__image-wrap">
                <img
                  className="work-card__image"
                  src={project.image}
                  alt={project.alt}
                  width="1200"
                  height="627"
                  loading="lazy"
                />
                <div className="work-card__topline">
                  <span className="work-card__number">{project.number}</span>
                  <span className="work-card__meta">{project.category}</span>
                </div>
                <div className="work-card__caption">
                  <div>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                  </div>
                  <span className="work-card__image-arrow" aria-hidden="true">↗</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default OurWork
