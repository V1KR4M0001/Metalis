import { useEffect, useRef, useState } from "react";
import galleryImage01 from "../Assets1/gallery-marquee-01.webp";
import galleryImage02 from "../Assets1/gallery-marquee-02.webp";
import galleryImage03 from "../Assets1/gallery-marquee-03.webp";
import galleryImage04 from "../Assets1/gallery-marquee-04.webp";
import galleryImage05 from "../Assets1/gallery-marquee-05.webp";
import galleryImage06 from "../Assets1/gallery-marquee-06.webp";
import galleryImage07 from "../Assets1/gallery-marquee-07.webp";
import galleryImage08 from "../Assets1/gallery-marquee-08.webp";
import galleryImage09 from "../Assets1/gallery-marquee-09.webp";
import galleryImage10 from "../Assets1/gallery-marquee-10.webp";
import galleryImage11 from "../Assets1/gallery-marquee-11.webp";
import galleryImage12 from "../Assets1/gallery-marquee-12.webp";

const galleryItems = [
  {
    id: "open-plan-living",
    category: "KITCHEN / LIVING",
    title: "Open-plan living",
    image: galleryImage01,
    alt: "Bright open-plan living room with a timber feature wall and kitchen",
  },
  {
    id: "staircase-lounge",
    category: "LIVING / GLAZING",
    title: "A softer kind of modern",
    image: galleryImage02,
    alt: "Contemporary lounge with a timber staircase and floor-to-ceiling glazing",
  },
  {
    id: "modern-home",
    category: "WINDOWS / EXTERIOR",
    title: "A modern home, framed",
    image: galleryImage03,
    alt: "Modern timber and glass home framed by a landscaped garden",
  },
  {
    id: "connected-interior",
    category: "KITCHEN / DETAIL",
    title: "Connected by design",
    image: galleryImage04,
    alt: "Open dining space with a dark stone table and a sculptural staircase",
  },
  {
    id: "quiet-retreat",
    category: "VANITY / BATHROOM",
    title: "A quiet retreat",
    image: galleryImage05,
    alt: "Minimal bathroom with a freestanding bath and glazed walk-in shower",
  },
  {
    id: "sunlit-lounge",
    category: "WALL PANELS / LIVING",
    title: "Light finds its way home",
    image: galleryImage06,
    alt: "Sunlit lounge with neutral seating, plants, and framed artwork",
  },
  {
    id: "glass-house",
    category: "WINDOWS / GLAZING",
    title: "A view that opens up",
    image: galleryImage07,
    alt: "Modern glass home opening onto a pool and garden",
  },
  {
    id: "restful-bedroom",
    category: "WARDROBE / BEDROOM",
    title: "A place to recharge",
    image: galleryImage08,
    alt: "Bright bedroom with a layered neutral bed and tall windows",
  },
  {
    id: "garden-living",
    category: "SLIDING DOORS / OUTDOOR",
    title: "Living, opened to the garden",
    image: galleryImage09,
    alt: "Glass sliding doors opening onto a timber pool deck",
  },
  {
    id: "warm-interior",
    category: "LIVING / STORAGE",
    title: "Warmth in every line",
    image: galleryImage10,
    alt: "Warm contemporary lounge with large windows and natural finishes",
  },
  {
    id: "sage-bathroom-vanity",
    category: "VANITY / BATHROOM",
    title: "A calmer kind of routine",
    image: galleryImage11,
    alt: "Minimal bathroom vanity with sage-green cabinetry and an illuminated mirror",
  },
  {
    id: "illuminated-bedroom-wardrobe",
    category: "WARDROBE / BEDROOM",
    title: "Storage, softly illuminated",
    image: galleryImage12,
    alt: "Bedroom wardrobe with glass doors, open shelving, and warm built-in lighting",
  },
];

function GalleryCard({ item, index, isClone = false }) {
  return (
    <figure
      className="gallery-marquee__card"
      aria-hidden={isClone || undefined}
    >
      <img
        className="gallery-marquee__image"
        src={item.image}
        alt={isClone ? "" : item.alt}
        width="1800"
        height="1200"
        loading="lazy"
      />
      <span className="gallery-marquee__shade" aria-hidden="true" />
      <span className="gallery-marquee__index">
        {String(index + 1).padStart(2, "0")} <span>/ 12</span>
      </span>
      <figcaption className="gallery-marquee__caption">
        <span className="gallery-marquee__category">{item.category}</span>
        <span className="gallery-marquee__title">{item.title}</span>
      </figcaption>
    </figure>
  );
}

function Gallery() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const galleryRef = useRef(null);
const trackRef = useRef(null);
const trackOffset = useRef(0);

const exploreButtonRef = useRef(null);
const modalRef = useRef(null);
const closeButtonRef = useRef(null);

// Refs for manual gallery dragging
const isDragging = useRef(false);
const dragStartX = useRef(0);
const dragStartOffset = useRef(0);


const handlePointerDown = (e) => {
  const track = trackRef.current;
  const segment = track?.firstElementChild;
  const segmentWidth = segment?.getBoundingClientRect().width;

  if (!track || !segmentWidth) return;

  isDragging.current = true;

  // Keep the initial position consistent with our infinite loop
  if (Math.abs(trackOffset.current) < 0.001) {
    trackOffset.current = -segmentWidth;
    track.style.transform =
      `translate3d(${-segmentWidth}px, 0, 0)`;
  }

  dragStartX.current = e.clientX;
  dragStartOffset.current = trackOffset.current;

  e.currentTarget.setPointerCapture(e.pointerId);
};

const handlePointerMove = (e) => {
  if (!isDragging.current) return;

  const track = trackRef.current;
  const segment = track?.firstElementChild;
  const segmentWidth = segment?.getBoundingClientRect().width;

  if (!track || !segmentWidth) return;

  const deltaX = e.clientX - dragStartX.current;
  const nextOffset = dragStartOffset.current + deltaX;

  const wrappedOffset =
    ((nextOffset % segmentWidth) + segmentWidth) % segmentWidth;

  const offset = wrappedOffset - segmentWidth;

  trackOffset.current = offset;
  track.style.transform =
    `translate3d(${offset}px, 0, 0)`;
};

const handlePointerUp = (e) => {
  isDragging.current = false;

  if (e.currentTarget.hasPointerCapture(e.pointerId)) {
    e.currentTarget.releasePointerCapture(e.pointerId);
  }
};


  useEffect(() => {
    const gallery = galleryRef.current;
    const track = trackRef.current;
    if (
      !gallery ||
      !track ||
      isModalOpen ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    let previousScrollY = window.scrollY;
    let galleryWasVisible = false;
    let animationFrame = 0;

    const updateMarquee = () => {
      animationFrame = 0;
      const currentScrollY = window.scrollY;
      const bounds = gallery.getBoundingClientRect();
      const galleryIsVisible =
        bounds.bottom > 0 && bounds.top < window.innerHeight;

      if (!galleryIsVisible) {
        galleryWasVisible = false;
        previousScrollY = currentScrollY;
        return;
      }

      if (!galleryWasVisible) {
        galleryWasVisible = true;
        previousScrollY = currentScrollY;
        return;
      }

      
if (isDragging.current) {
  previousScrollY = currentScrollY;
  return;
}

const scrollDelta = currentScrollY - previousScrollY;
previousScrollY = currentScrollY;
if (!scrollDelta) return;


      const segment = track.firstElementChild;
      const segmentWidth = segment?.getBoundingClientRect().width;
      if (!segmentWidth) return;

      const nextOffset = trackOffset.current - scrollDelta * 0.32;
      const wrappedOffset =
        ((nextOffset % segmentWidth) + segmentWidth) % segmentWidth;
      const offset = wrappedOffset - segmentWidth;

      trackOffset.current = offset;
      track.style.transform = `translate3d(${offset}px, 0, 0)`;
    };

    const onScroll = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(updateMarquee);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [isModalOpen]);

  useEffect(() => {
    if (!isModalOpen) return undefined;

    const triggerButton = exploreButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = modalRef.current?.querySelectorAll(
        "button:not([disabled])",
      );
      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.requestAnimationFrame(() => triggerButton?.focus());
    };
  }, [isModalOpen]);

  const openGallery = () => setIsModalOpen(true);

  return (
    <section
      className="gallery"
      id="gallery"
      ref={galleryRef}
      aria-labelledby="gallery-title"
    >
      <div className="gallery__inner">
        <header className="gallery__heading">
          <div>
            <p className="gallery__eyebrow">
              <span aria-hidden="true" /> THE METALIS GALLERY
            </p>
            <h2 id="gallery-title">
              Spaces shaped for <em>living.</em>
            </h2>
          </div>
          <p>
            New perspectives on considered interiors. Scroll to explore the
            details, materials, and spaces that make a home.
          </p>
        </header>

        <div className="gallery-marquee">
          
<div
  className="gallery-marquee__viewport"
  role="group"
  aria-label="Metalis project gallery"
  onPointerDown={handlePointerDown}
  onPointerMove={handlePointerMove}
  onPointerUp={handlePointerUp}
  onPointerCancel={handlePointerUp}
>

            <div className="gallery-marquee__track" ref={trackRef}>
              <div className="gallery-marquee__set">
                {galleryItems.map((item, index) => (
                  <GalleryCard key={item.id} item={item} index={index} />
                ))}
              </div>
              <div className="gallery-marquee__set" aria-hidden="true">
                {galleryItems.map((item, index) => (
                  <GalleryCard
                    key={item.id}
                    item={item}
                    index={index}
                    isClone
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="gallery__footer">
            <p>
              10 considered spaces <span aria-hidden="true">·</span> Made for
              the way you live
            </p>
            <button
              className="gallery__explore"
              ref={exploreButtonRef}
              type="button"
              onClick={openGallery}
            >
              Explore all <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div
          className="gallery-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsModalOpen(false);
          }}
        >
          <div className="gallery-modal__panel" ref={modalRef}>
            <header className="gallery-modal__header">
              <div>
                <p className="gallery__eyebrow">
                  <span aria-hidden="true" /> THE METALIS GALLERY
                </p>
                <h2 id="gallery-modal-title">Explore all spaces</h2>
                <p>Ten interiors, details, and ideas to make your own.</p>
              </div>
              <button
                className="gallery-modal__close"
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close gallery"
              >
                <span aria-hidden="true">×</span>
                <span>Close</span>
              </button>
            </header>

            <div className="gallery-modal__grid">
              {galleryItems.map((item, index) => (
                <figure className="gallery-modal__item" key={item.id}>
                  <div className="gallery-modal__media">
                    <img
                      src={item.image}
                      alt={item.alt}
                      width="1800"
                      height="1200"
                      loading="lazy"
                    />
                    <span className="gallery-modal__number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <figcaption>
                    <span>{item.category}</span>
                    <h3>{item.title}</h3>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;
