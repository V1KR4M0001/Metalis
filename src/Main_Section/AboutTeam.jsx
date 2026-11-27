import { useEffect, useRef, useState } from 'react'

const teamMembers = [
  {
    name: 'Ankit Deshwal',
    initials: 'AD',
    qualification: 'M.Plan',
    years: 10,
    phone: '9034346105',
    description: 'Bringing a decade of architectural experience to spaces made for everyday living.',
  },
  {
    name: 'Yaman Bhardwaj',
    initials: 'YB',
    qualification: 'M.Tech',
    years: 10,
    phone: '9034346105',
    description: 'Bringing a decade of architectural experience to spaces made for everyday living.',
  },
]

const aboutSlides = [
  ...teamMembers.map((member) => ({ type: 'architect', ...member })),
  {
    type: 'company',
    name: 'Metalis',
    description: "We'd be happy to discuss your project or welcome you to our Panipat studio.",
    address: 'SCO 38, Sector 18',
    city: 'Panipat 132103',
    email: 'enquiries@metalis.info',
    phone: '9034346105',
  },
]

function AboutTeam() {
  const sectionRef = useRef(null)
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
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

  useEffect(() => {
    if (!isVisible) return undefined

    const timer = window.setInterval(() => {
      if (document.hidden) return
      setActiveSlideIndex((current) => (current + 1) % aboutSlides.length)
    }, 3000)

    return () => window.clearInterval(timer)
  }, [isVisible])

  const slide = aboutSlides[activeSlideIndex]

  return (
    <section
      className={`about-team${isVisible ? ' about-team--visible' : ''}`}
      id="about"
      ref={sectionRef}
      aria-labelledby="about-team-title"
    >
      <div className="about-team__inner">
        <header className="about-team__heading">
          <div>
            <p className="about-team__eyebrow">
              <span aria-hidden="true" />
              Meet the Metalis team
            </p>
            <h2 id="about-team-title">
              Good spaces
              <br />
              start with <em>people.</em>
            </h2>
          </div>
          <div className="about-team__intro">
            <p>
              Meet our architects and connect with Metalis for aluminium
              interior solutions from our Panipat studio, whether you&apos;re
              ready to build or still exploring ideas.
            </p>
          </div>
        </header>

        <div className="about-team__grid">
          <article className="about-team__card" key={`${slide.type}-${slide.name}`}>
            <div
              className={`about-team__visual${slide.type === 'company' ? ' about-team__visual--brand' : ''}`}
              aria-hidden={slide.type === 'architect' ? 'true' : undefined}
            >
              <span className="about-team__visual-orbit" aria-hidden="true" />
              {slide.type === 'company' ? (
                <img
                  className="about-team__logo"
                  src="/metalis-logo.png"
                  alt="Metalis"
                  width="1402"
                  height="318"
                />
              ) : (
                <>
                  <span className="about-team__monogram">{slide.initials}</span>
                  <span className="about-team__visual-caption">DESIGN<br />WITH INTENT</span>
                  <span className="about-team__experience">
                    <strong>{slide.years}</strong>
                    <span>years<br />experience</span>
                  </span>
                </>
              )}
            </div>

            <div className="about-team__profile">
              <p className="about-team__role">
                {slide.type === 'company' ? 'Visit' : 'Architect'}
                <span>•</span>
                {slide.type === 'company' ? 'Contact' : 'Metalis'}
              </p>
              <h3>{slide.name}</h3>
              <p className="about-team__description">{slide.description}</p>

              {slide.type === 'company' ? (
                <dl className="about-team__details about-team__details--company">
                  <div>
                    <dt>Address</dt>
                    <dd><address>{slide.address}<br />{slide.city}</address></dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd><a href={`mailto:${slide.email}`}>{slide.email}</a></dd>
                  </div>
                  <div>
                    <dt>Phone</dt>
                    <dd><a href={`tel:${slide.phone}`}>{slide.phone}</a></dd>
                  </div>
                </dl>
              ) : (
                <>
                  <dl className="about-team__details">
                    <div>
                      <dt>Qualification</dt>
                      <dd>{slide.qualification}</dd>
                    </div>
                    <div>
                      <dt>Experience</dt>
                      <dd>{slide.years} years</dd>
                    </div>
                    <div>
                      <dt>Designation</dt>
                      <dd>Architect</dd>
                    </div>
                  </dl>

                  <a className="about-team__contact" href={`tel:${slide.phone}`}>
                    <span>
                      <small>Let&apos;s talk about your space</small>
                      {slide.phone}
                    </span>
                    <span className="about-team__contact-arrow" aria-hidden="true">↗</span>
                  </a>
                </>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default AboutTeam
