import { products } from './productData.js'
import { productImages } from './productImages.js'

function ProductDetail({ slug }) {
  const product = products.find((item) => item.slug === slug)

  if (!product) {
    return (
      <section className="product-detail">
        <div className="product-detail__inner product-detail__not-found">
          <p className="product-detail__eyebrow">Product details</p>
          <h1>We couldn&apos;t find that product.</h1>
          <a className="product-detail__back" href="/#products">Back to all products <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    )
  }

  const image = productImages[product.slug]

  return (
    <section className="product-detail" aria-labelledby="product-detail-title">
      <div className="product-detail__inner">
        <a className="product-detail__back" href="/#products">
          <span aria-hidden="true">←</span> All products
        </a>

        <div className="product-detail__hero">
          <div className="product-detail__copy">
            <p className="product-detail__eyebrow">
              {product.category}
              <span>{product.number} / 05</span>
            </p>
            <h1 id="product-detail-title">{product.name}</h1>
            <h2>{product.detailHeading}</h2>
            <p className="product-detail__description">{product.detailDescription}</p>
            <button
              className="product-detail__enquire"
              type="button"
              onClick={() => window.dispatchEvent(new Event('metalis:open-enquiry'))}
            >
              Ask about this product <span aria-hidden="true">↗</span>
            </button>
          </div>

          <div className="product-detail__artwork">
            <div className="product-detail__image-frame">
              <img
                className="product-detail__image"
                src={image.src}
                alt={image.alt}
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        </div>

        <div className="product-detail__features">
          <div className="product-detail__features-intro">
            <p className="product-detail__eyebrow">Made for your space</p>
            <h2>Thoughtful by design.<br /><em>Aluminium by nature.</em></h2>
          </div>
          <div className="product-detail__highlights">
            {product.highlights.map((highlight, index) => (
              <div className="product-detail__highlight" key={highlight}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductDetail
