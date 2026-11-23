import { useEffect, useRef, useState } from 'react'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Our collection', href: '#products' },
  { label: 'Selected projects', href: '#projects' },
  { label: 'The gallery', href: '#gallery' },
]

function Footer({ isProductPage = false }) {
  const footerRef = useRef(null)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [isVisible, setIsVisible] = useState(
    () => typeof window === 'undefined'
      || !('IntersectionObserver' in window)
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const footer = footerRef.current
    if (!footer || !('IntersectionObserver' in window)) {
      setIsVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 },
    )

    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let frameId = 0
    const updateVisibility = () => {
      if (frameId) return

      frameId = window.requestAnimationFrame(() => {
        frameId = 0
        setShowBackToTop(window.scrollY > 560)
      })
    }

    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateVisibility)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [])

  const openEnquiry = () => {
    window.dispatchEvent(new Event('metalis:open-enquiry'))
  }
  const getHref = (href) => (isProductPage ? `/${href}` : href)
  const shareUrl = typeof window === 'undefined' ? '' : window.location.href
  const shareText = 'Explore Metalis premium aluminium kitchens, wardrobes and interiors'
  const encodedUrl = encodeURIComponent(shareUrl)
  const encodedText = encodeURIComponent(shareText)

  const shareNative = async () => {
    if (!navigator.share) return

    try {
      await navigator.share({
        title: 'Metalis',
        text: shareText,
        url: shareUrl,
      })
    } catch (error) {
      if (error?.name !== 'AbortError') {
        console.error('Unable to share Metalis.', error)
      }
    }
  }

  return (
    <>
      <footer
        className={`site-footer${isVisible ? ' site-footer--visible' : ''}`}
        ref={footerRef}
        aria-labelledby="site-footer-title"
      >
        <div className="site-footer__inner">
        <div className="site-footer__invitation">
          <div className="site-footer__invitation-copy">
            <p className="site-footer__eyebrow">
              <span aria-hidden="true" />
              A good place to begin
            </p>
            <h2 id="site-footer-title">
              Make room for <em>better living.</em>
            </h2>
          </div>
          <button
            className="site-footer__invitation-link"
            type="button"
            onClick={openEnquiry}
            aria-label="Book a private consultation"
          >
            <span>Let&apos;s talk</span>
            <span className="site-footer__invitation-arrow" aria-hidden="true">↗</span>
          </button>
          <span className="site-footer__index" aria-hidden="true">M / 01</span>
        </div>

        <div className="site-footer__marquee" aria-hidden="true">
          <div className="site-footer__marquee-track">
            <span>Thoughtful by design <i>✳</i> Made for living <i>✳</i> Built to last <i>✳</i>&nbsp;</span>
            <span>Thoughtful by design <i>✳</i> Made for living <i>✳</i> Built to last <i>✳</i>&nbsp;</span>
          </div>
        </div>

        <div className="site-footer__main">
          <div className="site-footer__brand">
            <a className="site-footer__brand-link" href={getHref('#home')} aria-label="Metalis home">
              <img
                className="site-footer__brand-logo"
                src="/metalis-logo.png"
                alt="Metalis — The Future of Modular Living"
                width="1402"
                height="318"
              />
            </a>
            <p>Considered spaces, precision-made around the way you live.</p>
          </div>

          <nav className="site-footer__nav" aria-label="Footer navigation">
            <p className="site-footer__label">Explore</p>
            {navigation.map(({ label, href }) => (
              <a href={getHref(href)} key={href}>{label}<span aria-hidden="true">↗</span></a>
            ))}
          </nav>

          <div className="site-footer__contact">
            <p className="site-footer__label">Start a conversation</p>
            <button type="button" onClick={openEnquiry}>
              Tell us about your space <span aria-hidden="true">↗</span>
            </button>
            <a
              href="https://api.whatsapp.com/send?phone=917056100259&text=Hi%20Metalis%2C%20I%27d%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <a href="mailto:enquiries@metalis.info?subject=Metalis%20project%20enquiry">
              Email us <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="site-footer__share">
            <p className="site-footer__label">Share Metalis</p>
            <div className="site-footer__share-links" aria-label="Social sharing links">
              <a
                href={`https://api.whatsapp.com/send?text=${encodedText}%20${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                X
              </a>
              {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
                <button type="button" onClick={shareNative}>
                  More
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} Metalis. Made for living.</p>
          <p className="site-footer__bottom-note">Designed by Code Squid</p>
          <a href={getHref('#home')}>Back to top <span aria-hidden="true">↑</span></a>
        </div>
        </div>
      </footer>
      <button
        className={`back-to-top${showBackToTop ? ' back-to-top--visible' : ''}`}
        type="button"
        aria-label="Back to top"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        onClick={() => {
          const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'instant'
            : 'smooth'
          window.scrollTo({ top: 0, behavior })
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 19V5M6.5 10.5 12 5l5.5 5.5" />
        </svg>
      </button>
    </>
  )
}

export default Footer
