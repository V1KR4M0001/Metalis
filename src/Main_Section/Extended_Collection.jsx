import { useEffect, useRef, useState } from 'react'
import ProductArtwork from './ProductArtwork.jsx'
import { products } from './productData.js'

function ExtendedCollection() {
  const sectionRef = useRef(null)
  const [animationRuns, setAnimationRuns] = useState({})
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
      { threshold: 0.18 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      className={`extended-collection${isVisible ? ' extended-collection--visible' : ''}`}
      id="products"
      ref={sectionRef}
      aria-labelledby="products-title"
    >
      <div className="extended-collection__inner">
        <header className="extended-collection__heading">
          <p className="extended-collection__eyebrow">
            <span aria-hidden="true" />
            All-aluminium collection
          </p>
          <div className="extended-collection__title-row">
            <h2 id="products-title">
              Aluminium for
              <br />
              <em>every room.</em>
            </h2>
            <p>
              Wardrobes, kitchens, wall panels, vanities and TV units — each one
              thoughtfully made in aluminium for a clean, lasting finish.
            </p>
          </div>
        </header>

        <div className="extended-collection__grid">
          {products.map((item, index) => {
            const playPreview = () => setAnimationRuns((current) => ({
              ...current,
              [item.visual]: (current[item.visual] || 0) + 1,
            }))
            const handleProductIntent = () => {
              playPreview()
            }

            return (
              <article
                className={`extended-card extended-card--${item.visual}`}
                key={item.slug}
                style={{ '--card-index': index }}
              >
                <a
                  className="extended-card__link"
                  href={`/products/${item.slug}`}
                  aria-label={`${item.name} details`}
                  onMouseEnter={handleProductIntent}
                  onFocus={handleProductIntent}
                >
                  <ProductArtwork
                    item={item}
                    animationRun={animationRuns[item.visual] || 0}
                    showHint
                  />
                  <div className="extended-card__meta">
                    <span>{item.number} / {item.category}</span>
                    <span className="extended-card__arrow" aria-hidden="true">↗</span>
                  </div>
                  <div className="extended-card__copy">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                  </div>
                </a>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ExtendedCollection
