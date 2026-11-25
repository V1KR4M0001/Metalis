import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import kitchenIsland from '../Assets1/kitchen-island-poster.webp'
import kitchenInterior from '../Assets1/kitchen-interior-poster.webp'
import kitchenGranite from '../Assets1/kitchen-granite-poster.webp'
import projectFour from '../Assets1/project-four.webp'
import projectFive from '../Assets1/project-five.webp'

const projects = [
  {
  number: '01',
  category: 'Residential / Kitchens',
  name: 'A brighter everyday',
  description: 'Clean-lined cabinetry and a generous island bring the home together.',

  detail:
    'A calm, open kitchen planned around the way the family actually lives. Handle-free cabinetry, a generous island and quiet-close hardware keep everything light and effortless.',

  specialization: 'Luxury Modular Kitchen',

  materials: [
    'Aluminium',
    'Quartz',
    'Tempered Glass',
    'Premium Laminates',
  ],

  features: [
    'Handle-free cabinetry',
    'Soft-close hardware',
    'Customized storage',
    'Central kitchen island',
  ],

  specs: [
    { label: 'Design', value: 'Made to measure' },
    { label: 'Finish', value: 'Curated palette' },
    { label: 'Support', value: 'From brief to build' },
  ],

  image: kitchenIsland,
  alt: 'Bright white kitchen with a large central island and contemporary cabinetry',
},
  {
    number: '02',
    category: 'Bespoke / Kitchen interiors',
    name: 'Made for living',
    description: 'Thoughtful storage and considered finishes, made to feel at home.',
    detail:
      'Tailored storage solves the small daily frustrations, while dark stone counters add contrast against soft white cabinetry.',
    specialization: 'Bespoke Kitchen Interiors',

materials: [
  'Aluminium',
  'Dark Stone',
  'Matte White Panels',
],

features: [
  'Tailored storage solutions',
  'Customized cabinetry',
  'Dark stone countertops',
  'Space optimization',
],
    specs: [
      { label: 'Design', value: 'Bespoke storage' },
      { label: 'Finish', value: 'Stone & matte white' },
      { label: 'Support', value: 'From brief to build' },
    ],
    image: kitchenInterior,
    alt: 'Light-filled kitchen with tailored white cabinetry and dark stone counters',
  },
  {
    number: '03',
    category: 'Materials / Detail',
    name: 'Details that define',
    description: 'A refined mix of stone, clean lines and soft light gives this space its character.',
    detail:
      'Granite surfaces, crisp edges and soft natural light give this kitchen its character. Every junction is detailed to look effortless.',
    
    specialization: 'Premium Kitchen Finishing',

materials: [
  'Granite',
  'Aluminium',
  'Gloss Finish Panels',
],

features: [
  'Premium granite countertops',
  'Precision edge finishing',
  'Contemporary cabinetry',
  'Natural lighting',
],

    specs: [
      { label: 'Design', value: 'Detail-led' },
      { label: 'Finish', value: 'Granite & gloss' },
      { label: 'Support', value: 'From brief to build' },
    ],
    image: kitchenGranite,
    alt: 'Refined kitchen with dark granite counters and bright cabinetry',
  },
  {
    number: '04',
    category: 'Residential / Interiors',
    name: 'Modern Interiors',
    description: 'Premium interiors with elegant finishes.',
    detail: 'Contemporary interiors designed for everyday living.',

    specialization: 'Luxury Interior Design',

    materials: [
      'Aluminium',
      'Glass',
      'Premium Laminates',
    ],

    features: [
      'Modern design',
      'Customized interiors',
      'Premium finishing',
    ],

    specs: [
      { label: 'Design', value: 'Contemporary' },
      { label: 'Finish', value: 'Premium' },
      { label: 'Support', value: 'From brief to build' },
    ],

    image: projectFour,
    alt: 'Modern luxury interior',
  },
  {
    number: '05',
    category: 'Residential / Living',
    name: 'Elegant Living',
    description: 'A refined and comfortable living space.',
    detail: 'A thoughtfully designed living space with premium materials.',

    specialization: 'Modern Living Spaces',

    materials: [
      'Aluminium',
      'Tempered Glass',
      'Wood Finish Panels',
    ],

    features: [
      'Space optimization',
      'Contemporary design',
      'Customized finishing',
    ],

    specs: [
      { label: 'Design', value: 'Made to measure' },
      { label: 'Finish', value: 'Elegant palette' },
      { label: 'Support', value: 'From brief to build' },
    ],

    image: projectFive,
    alt: 'Elegant modern living space',
  },
]

function OurWork() {
  const sectionRef = useRef(null)
  const modalRef = useRef(null)
  const closeBtnRef = useRef(null)
  const lastFocusedRef = useRef(null)

  const [activeProject, setActiveProject] = useState(null)
  const [isVisible, setIsVisible] = useState(
    () => typeof window === 'undefined'
      || !('IntersectionObserver' in window)
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

const openProject = (project, event) => {
  lastFocusedRef.current = event.currentTarget
  setActiveProject(project)
}

  const closeProject = useCallback(() => {
    setActiveProject(null)
    lastFocusedRef.current?.focus()
  }, [])

  // Reveal-on-scroll (unchanged)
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

  // Modal behaviour: scroll lock, Esc to close, focus trap
  useEffect(() => {
    if (!activeProject) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeProject()
        return
      }
      if (event.key !== 'Tab' || !modalRef.current) return

      const focusable = modalRef.current.querySelectorAll(
        'button, a[href], [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [activeProject, closeProject])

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
              role="button"
              tabIndex={0}
              aria-haspopup="dialog"
              aria-label={`View project: ${project.name}`}
              onClick={(e) => openProject(project, e)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  openProject(project, e)
                }
              }}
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

      {activeProject && createPortal(
        <div
          className="project-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={closeProject}
        >
          <div
            className="project-modal__panel"
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="project-modal__close"
              ref={closeBtnRef}
              onClick={closeProject}
              aria-label="Close project"
            >
              ×
            </button>

            <div className="project-modal__media">
              <img src={activeProject.image} alt={activeProject.alt} />
            </div>

            <div className="project-modal__content">
              <p className="project-modal__eyebrow">
                {activeProject.number} / {activeProject.category}
              </p>
              <h3 id="project-modal-title">{activeProject.name}</h3>
              <p className="project-modal__text">{activeProject.detail}</p>
              <div className="project-modal__section">
                <h4>Specialization</h4>
                <p>{activeProject.specialization}</p>
              </div>

              <div className="project-modal__section">
  <h4>Basic Details</h4>

  <dl className="project-modal__specs">
    {activeProject.specs.map((spec) => (
      <div key={spec.label}>
        <dt>{spec.label}</dt>
        <dd>{spec.value}</dd>
      </div>
    ))}
  </dl>
</div>

              {/* Materials Used */}

              <div className="project-modal__section">
                <h4>Materials Used</h4>

                <div className="project-modal__materials">
                  {activeProject.materials?.map((material) => (
                    <span key={material}>
                      {material}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Features */}

              <div className="project-modal__section">
                <h4>Key Features</h4>

                <ul className="project-modal__features">
                  {activeProject.features?.map((feature) => (
                    <li key={feature}>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                className="project-modal__cta"
                type="button"
                onClick={() => {
                  setActiveProject(null)
                  window.dispatchEvent(
                    new Event('metalis:open-enquiry')
                  )
                }}
              >
                Enquire about this project ↗
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  )
}

export default OurWork