import { products } from './productData.js'
import { productImages } from './productImages.js'

const showcaseItems = [
  {
    image: productImages.wardrobes.src,
    imageAlt: productImages.wardrobes.alt,
    icon: 'wardrobe',
    imageSide: 'right',
    segments: [{ product: products[0], lines: ['Aluminium', 'Wardrobe', 'Designs'], accentLine: 1 }],
  },
  {
    image: productImages.kitchen.src,
    imageAlt: productImages.kitchen.alt,
    icon: 'kitchen',
    imageSide: 'left',
    segments: [{ product: products[1], lines: ['Aluminium', 'Modular', 'Kitchen'], accentLine: 1 }],
  },
  {
    image: productImages['wall-panels'].src,
    imageAlt: productImages['wall-panels'].alt,
    icon: 'panels',
    imageSide: 'right',
    segments: [{ product: products[2], lines: ['Wall', 'Panels'], accentLine: 1 }],
  },
  {
    image: productImages['tv-unit'].src,
    imageAlt: productImages['tv-unit'].alt,
    icon: 'tv-unit',
    imageSide: 'left',
    segments: [
      { product: products[3], lines: ['Vanity,'] },
      { product: products[4], lines: ['TV Unit'], accentLine: 0 },
    ],
  },
]

function ProductIcon({ type }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      {type === 'wardrobe' && (
        <>
          <rect x="7" y="4" width="18" height="23" />
          <path d="M16 4v23M13.5 14v3M18.5 14v3" />
        </>
      )}
      {type === 'kitchen' && (
        <>
          <path d="M16 3v6M12 9h8l5 5H7l5-5Z" />
          <path d="M8 16h16v10H8zM12 19h2M18 19h2M12 23h2M18 23h2" />
        </>
      )}
      {type === 'panels' && (
        <>
          <path d="M7 4v23M13 4v23M19 4v23M25 4v23" />
          <path d="M5 4h22M5 27h22" />
        </>
      )}
      {type === 'tv-unit' && (
        <>
          <rect x="5" y="4" width="22" height="14" />
          <path d="M16 18v4M10 22h12M7 25h18v3H7z" />
        </>
      )}
    </svg>
  )
}

function ExtendedCollection() {
  return (
    <section
      className="extended-collection"
      id="products"
      aria-label="Aluminium products"
    >
      <div className="extended-collection__inner">
        <div className="product-pathway">
          <svg
            className="product-pathway__connector"
            viewBox="0 0 1000 1200"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M760 130 C760 235 260 255 260 405 S760 520 760 670 S260 780 260 960" />
            <circle cx="760" cy="130" r="5" />
            <circle cx="260" cy="405" r="5" />
            <circle cx="760" cy="670" r="5" />
            <circle cx="260" cy="960" r="5" />
          </svg>

          {showcaseItems.map((item, index) => {
            const destination = item.segments[item.segments.length - 1].product

            return (
              <article
                className={`product-feature product-feature--image-${item.imageSide}`}
                key={destination.slug}
                aria-labelledby={`product-feature-title-${index}`}
              >
                <div className="product-feature__media">
                  <img
                    className="product-feature__image"
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="product-feature__copy">
                  <div className="product-feature__heading">
                    <div className="product-feature__icon">
                      <ProductIcon type={item.icon} />
                    </div>
                    <div className="product-feature__heading-copy">
                      <span className="product-feature__rule" aria-hidden="true" />
                      <h3 className="product-feature__title" id={`product-feature-title-${index}`}>
                        {item.segments.map((segment) => (
                          <a
                            className="product-feature__name"
                            href={`/products/${segment.product.slug}`}
                            key={segment.product.slug}
                          >
                            {segment.lines.map((line, lineIndex) => (
                              <span
                                className={lineIndex === segment.accentLine ? 'product-feature__accent' : ''}
                                key={line}
                              >
                                {line}
                              </span>
                            ))}
                          </a>
                        ))}
                      </h3>
                    </div>
                  </div>
                  <a
                    className="product-feature__arrow"
                    href={`/products/${destination.slug}`}
                    aria-label={`Know more about ${destination.name}`}
                  >
                    Know More  <span className="product-feature__arrow-icon" aria-hidden="true">&#8599;</span>
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ExtendedCollection
