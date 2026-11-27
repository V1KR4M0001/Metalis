import { useEffect, useRef, useState } from 'react'

const whatsappNumber = '919034346105'
const enquiryUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=Hi%20Metalis%2C%20I%27d%20like%20to%20discuss%20a%20project.`

function FloatingContact() {
  const [contactOpen, setContactOpen] = useState(false)
  const [enquiryOpen, setEnquiryOpen] = useState(false)
  const nameInputRef = useRef(null)
  const enquiryButtonRef = useRef(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    const handleOpenEnquiry = () => setEnquiryOpen(true)
    window.addEventListener('metalis:open-enquiry', handleOpenEnquiry)
    return () => window.removeEventListener('metalis:open-enquiry', handleOpenEnquiry)
  }, [])

  useEffect(() => {
    if (!enquiryOpen) return undefined

    const previousOverflow = document.body.style.overflow
    const triggerButton = enquiryButtonRef.current
    document.body.style.overflow = 'hidden'
    nameInputRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setEnquiryOpen(false)
        return
      }

      if (event.key !== 'Tab') return

      const focusableElements = dialogRef.current?.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
      )
      if (!focusableElements?.length) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      triggerButton?.focus()
    }
  }, [enquiryOpen])

  const submitEnquiry = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const message = [
      'Hi Metalis, I would like to discuss a project.',
      '',
      `Name: ${formData.get('name')}`,
      `Phone: ${formData.get('phone')}`,
      `Email: ${formData.get('email') || 'Not provided'}`,
      `City: ${formData.get('city')}`,
      `Looking for: ${formData.get('project')}`,
      `Estimated budget: ${formData.get('budget')}`,
      `Project details: ${formData.get('message') || 'Not provided'}`,
    ].join('\n')

    window.open(
      `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    )
    setEnquiryOpen(false)
  }

  return (
    <>
      <aside className="contact-dock" aria-label="Contact Metalis">
        {contactOpen && (
          <div className="contact-dock__card" id="contact-dock-card">
            <p className="contact-dock__kicker">METALIS DESIGN STUDIO</p>
            <p className="contact-dock__title">Planning a space of your own?</p>
            <a
              className="contact-dock__card-link"
              href={enquiryUrl}
              target="_blank"
              rel="noreferrer"
            >
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}

        <button
          className={`contact-dock__icon contact-dock__icon--assistant${contactOpen ? ' contact-dock__icon--active' : ''}`}
          type="button"
          aria-label={contactOpen ? 'Close Metalis contact panel' : 'Open Metalis contact panel'}
          aria-expanded={contactOpen}
          aria-controls="contact-dock-card"
          onClick={() => setContactOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M8 8.5h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2Z" />
            <path d="M12 5v3.5M9 5h6M9.5 12.5h.01M14.5 12.5h.01M9.5 15.5h5" />
            <path d="M4 12v4M20 12v4" />
          </svg>
        </button>

        <a
          className="contact-dock__icon contact-dock__icon--whatsapp"
          href={enquiryUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Start a conversation on WhatsApp"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M20 11.7a8.1 8.1 0 0 1-11.9 7.1L4 20l1.2-4A8.1 8.1 0 1 1 20 11.7Z" />
            <path d="M9 8.3c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.5.7c-.2.2-.2.4 0 .6.6 1 1.4 1.7 2.4 2.2.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .6-.3 1.1-.7 1.4-.5.4-1.1.6-1.8.4-1-.2-2.2-.8-3.5-1.9-1.1-1-2-2.4-2.2-3.3-.3-.9-.1-1.6.3-2.3Z" />
          </svg>
        </a>

        <a
          className="contact-dock__icon contact-dock__icon--email"
          href="mailto:enquiries@metalis.info?subject=Metalis%20project%20enquiry"
          aria-label="Email Metalis about a project"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
            <path d="m4.5 7 7.5 6 7.5-6" />
          </svg>
        </a>

        <button
          ref={enquiryButtonRef}
          className="contact-dock__cta"
          type="button"
          onClick={() => setEnquiryOpen(true)}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 5.5h16v11H9l-5 3v-14Z" />
          </svg>
          Enquire now
        </button>
      </aside>

      {enquiryOpen && (
        <div
          className="enquiry-modal"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setEnquiryOpen(false)
          }}
        >
          <section
            ref={dialogRef}
            className="enquiry-modal__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-title"
            aria-describedby="enquiry-description"
          >
            <div className="enquiry-modal__intro">
              <button
                className="enquiry-modal__close enquiry-modal__close--mobile"
                type="button"
                aria-label="Close enquiry form"
                onClick={() => setEnquiryOpen(false)}
              >
                <span aria-hidden="true">×</span>
              </button>
              <p className="enquiry-modal__eyebrow"><span /> PRIVATE CONSULTATION</p>
              <h2 id="enquiry-title">Let&apos;s make room for <em>better living.</em></h2>
              <p id="enquiry-description">
                Tell us a little about your project. Our design team will help you find the right way forward.
              </p>
              <div className="enquiry-modal__note">
                <span className="enquiry-modal__note-mark" aria-hidden="true">M</span>
                <span>Thoughtful design. Precision-made for your home.</span>
              </div>
            </div>

            <div className="enquiry-modal__form-wrap">
              <div className="enquiry-modal__form-heading">
                <div>
                  <p className="enquiry-modal__step">YOUR PROJECT, IN YOUR WORDS</p>
                  <h3>Start a conversation</h3>
                </div>
                <button
                  className="enquiry-modal__close enquiry-modal__close--desktop"
                  type="button"
                  aria-label="Close enquiry form"
                  onClick={() => setEnquiryOpen(false)}
                >
                  <span aria-hidden="true">×</span>
                </button>
              </div>

              <form className="enquiry-form" onSubmit={submitEnquiry}>
                <div className="enquiry-form__grid">
                  <label className="enquiry-form__field">
                    <span>Your name <span aria-hidden="true">*</span></span>
                    <input ref={nameInputRef} autoComplete="name" name="name" placeholder="e.g. Aanya Sharma" required />
                  </label>
                  <label className="enquiry-form__field">
                    <span>Phone number <span aria-hidden="true">*</span></span>
                    <input autoComplete="tel" name="phone" type="tel" placeholder="+91 98765 43210" required />
                  </label>
                  <label className="enquiry-form__field">
                    <span>Email address</span>
                    <input autoComplete="email" name="email" type="email" placeholder="you@example.com" />
                  </label>
                  <label className="enquiry-form__field">
                    <span>Project city <span aria-hidden="true">*</span></span>
                    <input autoComplete="address-level2" name="city" placeholder="Where is your home?" required />
                  </label>
                  <label className="enquiry-form__field enquiry-form__field--full">
                    <span>I&apos;m interested in <span aria-hidden="true">*</span></span>
                    <select name="project" defaultValue="" required>
                      <option value="" disabled>Select a space to get started</option>
                      <option value="Kitchen">Kitchen</option>
                      <option value="Wardrobe">Wardrobe</option>
                      <option value="Doors and interiors">Doors &amp; interiors</option>
                      <option value="Complete home interiors">Complete home interiors</option>
                      <option value="Other">Something else</option>
                    </select>
                  </label>
                  <label className="enquiry-form__field enquiry-form__field--full">
                    <span>Estimated budget <span aria-hidden="true">*</span></span>
                    <select name="budget" defaultValue="" required>
                      <option value="" disabled>Select your approximate budget (INR)</option>
                      <option value="Under ₹5 lakh">Under ₹5 lakh</option>
                      <option value="₹5 lakh – ₹10 lakh">₹5 lakh – ₹10 lakh</option>
                      <option value="₹10 lakh – ₹20 lakh">₹10 lakh – ₹20 lakh</option>
                      <option value="₹20 lakh – ₹35 lakh">₹20 lakh – ₹35 lakh</option>
                      <option value="Above ₹35 lakh">Above ₹35 lakh</option>
                      <option value="Need guidance">I&apos;m not sure yet</option>
                    </select>
                  </label>
                  <label className="enquiry-form__field enquiry-form__field--full">
                    <span>A few details <span className="enquiry-form__optional">OPTIONAL</span></span>
                    <textarea name="message" rows="3" placeholder="Share your ideas, timeline or anything you'd like us to know." />
                  </label>
                </div>
                <div className="enquiry-form__footer">
                  <p>Your details open in WhatsApp when you continue.</p>
                  <button className="enquiry-form__submit" type="submit">
                    Continue on WhatsApp <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </form>
            </div>
          </section>
        </div>
      )}
    </>
  )
}

export default FloatingContact
