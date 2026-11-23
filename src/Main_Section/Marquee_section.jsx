const marqueeItems = [
  'Architectural Aluminium',
  'Windows & Doors',
  'Interior Systems',
  'Precision Craftsmanship',
  'Made to Last',
]

function Marquee_section() {
  return (
    <section className="marquee" aria-label="Metalis products and craftsmanship">
      <div className="marquee__track">
        {[0, 1].map((group) => (
          <div className="marquee__group" key={group} aria-hidden={group === 1}>
            {marqueeItems.map((item) => (
              <span className="marquee__item" key={item}>
                {item}
                <span className="marquee__separator" aria-hidden="true">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Marquee_section
