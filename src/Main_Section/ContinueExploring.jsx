import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import kitchenGranite from '../Assets1/kitchen-granite-poster.webp'
import kitchenInterior from '../Assets1/kitchen-interior-poster.webp'
import kitchenIsland from '../Assets1/kitchen-island-poster.webp'

const destinations = [
  {
    number: '1',
    category: 'THE COLLECTION',
    title: 'Find your finish.',
    description: 'Explore kitchens, wardrobes and details made around your home.',
    image: kitchenInterior,
    alt: 'Contemporary kitchen interior with tailored cabinetry',
    href: '#products',
    action: 'Explore the collection',
    visual: 'collection',
  },
  {
    number: '2',
    category: 'OUR JOURNAL',
    title: 'Spaces, brought to life.',
    description: 'Step inside considered interiors shaped by real homes and real lives.',
    image: kitchenIsland,
    alt: 'Bright kitchen with a generous central island',
    href: '#projects',
    action: 'View our projects',
    visual: 'projects',
  },
  {
    number: '3',
    category: 'OUR GALLERY',
    title: 'A closer look.',
    description: 'Explore considered interiors, thoughtful details and spaces made for living.',
    image: kitchenGranite,
    alt: 'Refined kitchen featuring dark stone surfaces and light cabinetry',
    href: '#gallery',
    action: 'Explore the gallery',
    visual: 'gallery',
  },
]

function ContinueExploring() {
  const sectionRef = useRef(null)
  const carouselRef = useRef(null)
  const isCarouselInitialized = useRef(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isInView, setIsInView] = useState(false)
  const [isVisible, setIsVisible] = useState(
    () => typeof window === 'undefined'
      || !('IntersectionObserver' in window)
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useLayoutEffect(() => {
    const carousel = carouselRef.current
    if (!carousel) return

    isCarouselInitialized.current = false
    let secondFrame
    const firstFrame = window.requestAnimationFrame(() => {
      carousel.scrollLeft = 0
      secondFrame = window.requestAnimationFrame(() => {
        carousel.scrollLeft = 0
        setActiveIndex(0)
        isCarouselInitialized.current = true
      })
    })

    return () => {
      window.cancelAnimationFrame(firstFrame)
      if (secondFrame) window.cancelAnimationFrame(secondFrame)
      isCarouselInitialized.current = false
    }
  }, [])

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
      { threshold: 0.12 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section || !('IntersectionObserver' in window)) {
      setIsInView(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.1 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isInView || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const mobileQuery = window.matchMedia('(max-width: 600px)')
    if (!mobileQuery.matches) return undefined

    const advanceSlide = () => {
      if (document.hidden) return

      const nextIndex = (activeIndex + 1) % destinations.length
      const carousel = carouselRef.current
      const nextCard = carousel?.children[nextIndex]
      if (!carousel || !nextCard) return

      setActiveIndex(nextIndex)
      carousel.scrollTo({
        left: carousel.scrollLeft
          + nextCard.getBoundingClientRect().left
          - carousel.getBoundingClientRect().left,
        behavior: 'smooth',
      })
    }

    const timer = window.setInterval(advanceSlide, 5000)

    return () => window.clearInterval(timer)
  }, [activeIndex, isInView])

  const handleCarouselScroll = (event) => {
    if (!isCarouselInitialized.current) return

    const carousel = event.currentTarget
    let nearestIndex = 0
    let nearestDistance = Infinity

    Array.from(carousel.children).forEach((card, index) => {
      const distance = Math.abs(
        card.getBoundingClientRect().left - carousel.getBoundingClientRect().left,
      )
      if (distance < nearestDistance) {
        nearestDistance = distance
        nearestIndex = index
      }
    })

    setActiveIndex(nearestIndex)
  }

  const goToSlide = (index) => {
    const card = carouselRef.current?.children[index]
    if (!card || !carouselRef.current) return

    setActiveIndex(index)
    carouselRef.current.scrollTo({
      left: carouselRef.current.scrollLeft
        + card.getBoundingClientRect().left
        - carouselRef.current.getBoundingClientRect().left,
      behavior: 'smooth',
    })
  }

  return (
    <section
      className={`continue-exploring${isVisible ? ' continue-exploring--visible' : ''}`}
      id="explore"
      ref={sectionRef}
      aria-labelledby="continue-exploring-title"
    >
      <div className="continue-exploring__inner">
        <header className="continue-exploring__heading">
          <div>
            <p className="continue-exploring__eyebrow">
              <span aria-hidden="true" />
              A little more to discover
            </p>
            <h2 id="continue-exploring-title">
              Continue <em>exploring.</em>
            </h2>
          </div>
          <p>
            Good design is a journey. Take a closer look at the details, places
            and ideas behind Metalis.
          </p>
        </header>

        <div
          className="continue-exploring__grid"
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          aria-label="Explore more from Metalis"
        >
          {destinations.map((destination, index) => (
            <a
              className={`explore-card explore-card--${destination.visual}`}
              href={destination.href}
              key={destination.number}
              style={{ '--card-index': index }}
            >
              <div className="explore-card__image">
                <img
                  src={destination.image}
                  alt={destination.alt}
                  width="1200"
                  height="627"
                  loading="lazy"
                />
                <span className="explore-card__number">{destination.number}</span>
                <span className="explore-card__image-action">
                  Discover <span aria-hidden="true">↗</span>
                </span>
              </div>
              <div className="explore-card__content">
                <p className="explore-card__category">{destination.category}</p>
                <h3>{destination.title}</h3>
                <p className="explore-card__description">{destination.description}</p>
                <span className="explore-card__link">
                  {destination.action}
                  <span aria-hidden="true">↗</span>
                </span>
              </div>
            </a>
          ))}
        </div>
        <div className="continue-exploring__pagination" aria-label="Explore slides">
          <span className="continue-exploring__pagination-count">
            {activeIndex + 1}
            <span aria-hidden="true"> / </span>
            {destinations.length}
          </span>
          <div className="continue-exploring__pagination-dots">
            {destinations.map((destination, index) => (
              <button
                className={`continue-exploring__pagination-dot${index === activeIndex ? ' continue-exploring__pagination-dot--active' : ''}`}
                key={destination.number}
                type="button"
                aria-label={`Go to slide ${index + 1}: ${destination.title}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
          <span className="continue-exploring__pagination-hint">SWIPE TO EXPLORE</span>
        </div>
      </div>
    </section>
  )
}

export default ContinueExploring
