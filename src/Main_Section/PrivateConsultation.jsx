import kitchenInterior from '../Assets1/kitchen-interior-poster.webp'

function PrivateConsultation() {
  const openEnquiry = () => {
    window.dispatchEvent(new Event('metalis:open-enquiry'))
  }

  return (
    <section
      className="private-consultation"
      id="contact"
      aria-labelledby="private-consultation-title"
    >
      <div className="private-consultation__inner">
        <div className="private-consultation__visual">
          <img
            src={kitchenInterior}
            alt="Warm, contemporary kitchen interior designed for everyday living"
            width="1200"
            height="627"
            loading="lazy"
          />
          <span className="private-consultation__image-caption">
            MADE AROUND THE WAY YOU LIVE
          </span>
          <span className="private-consultation__image-index" aria-hidden="true">
            M / 01
          </span>
        </div>

        <div className="private-consultation__content">
          <p className="private-consultation__eyebrow">
            <span aria-hidden="true" />
            Private consultation
          </p>
          <h2 id="private-consultation-title">
            Ready to elevate your <em>lifestyle?</em>
          </h2>
          <p className="private-consultation__description">
            Collaborate with our design team to shape a space that feels
            unmistakably yours. Thoughtful planning, precision-made details,
            and a little more room for the way you want to live.
          </p>
          <div className="private-consultation__actions">
            <button
              className="private-consultation__book"
              type="button"
              onClick={openEnquiry}
            >
              Book a consultation <span aria-hidden="true">↗</span>
            </button>
            <a className="private-consultation__experience" href="#gallery">
              Explore the experience
              <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="private-consultation__footnote">
            A considered first conversation. No pressure, just possibilities.
          </p>
        </div>
      </div>
    </section>
  )
}

export default PrivateConsultation
