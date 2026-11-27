import { useEffect, useState } from 'react'
import video01 from '../Assets1/vide01.mp4'
import video02 from '../Assets1/vide02.mp4'
import video03 from '../Assets1/vide03.mp4'

const slides = [
  {
    eyebrow: 'PREMIUM ALUMINIUM INTERIORS',
    title: ['ALUMINIUM MODULAR', 'KITCHENS BY METALIS.'],
    description: 'As an aluminium kitchen manufacturer, METALIS creates premium modular kitchens, custom wardrobes and made-to-measure interiors for the way you live.',
    action: 'Get a quote',
    actionType: 'enquiry',
    video: video01,
  },
  {
    eyebrow: 'DESIGNED AROUND YOU',
    title: ['FORM MEETS', 'EVERYDAY FUNCTION.'],
    description: 'Clean lines and considered details bring lasting ease to every room.',
    action: 'Explore our work',
    actionType: 'projects',
    video: video02,
  },
  {
    eyebrow: 'BUILT FOR THE LONG RUN',
    title: ['ALUMINIUM,', 'MADE TO LAST.'],
    description: 'Discover durable, beautifully finished interiors that feel right at home.',
    action: 'Start your project',
    actionType: 'enquiry',
    video: video03,
  },
]

function Hero_section() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length)
    }, 7000)

    return () => window.clearInterval(timer)
  }, [])

  const slide = slides[activeSlide]
  const openEnquiry = () => window.dispatchEvent(new Event('metalis:open-enquiry'))

  return (
    <section className="hero" aria-label="Metalis introduction">
      <video
        key={activeSlide}
        className="hero__video"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        onLoadedMetadata={(event) => {
          event.currentTarget.playbackRate = 1
        }}
      >
        <source src={slide.video} type="video/mp4" />
      </video>
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__inner">
        <div className="hero__copy" key={activeSlide}>
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-line" aria-hidden="true" />
            {slide.eyebrow}
          </p>
          <h1 className="hero__title">
            {slide.title.map((line, index) => (
              <span
                className={`hero__title-line${index === 0 ? ' hero__title-line--accent' : ''}`}
                key={line}
              >
                {line}
              </span>
            ))}
          </h1>
          <p className="hero__description">{slide.description}</p>
          {slide.actionType === 'enquiry' ? (
            <button className="hero__action" type="button" onClick={openEnquiry}>
              {slide.action}
              <span aria-hidden="true">↗</span>
            </button>
          ) : (
            <a className="hero__action" href="#projects">
              {slide.action}
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>

        <div className="hero__footer">
          <div className="hero__pagination" aria-label="Choose a hero slide">
            {slides.map((item, index) => (
              <button
                className={index === activeSlide ? 'hero__dot hero__dot--active' : 'hero__dot'}
                key={item.eyebrow}
                type="button"
                aria-label={`Show slide ${index + 1}: ${item.eyebrow.toLowerCase()}`}
                aria-current={index === activeSlide ? 'true' : undefined}
                onClick={() => setActiveSlide(index)}
              >
                <span />
              </button>
            ))}
          </div>
          <a className="hero__scroll" href="#projects">
            <span>Scroll to explore</span>
            <span className="hero__scroll-line" aria-hidden="true" />
          </a>
        </div>

      </div>
    </section>
  )
}

export default Hero_section
