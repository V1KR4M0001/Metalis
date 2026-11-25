function ProductArtwork({ item, animationRun = 0, showHint = false }) {
  return (
    <div className="extended-card__visual">
      {showHint && (
        <span className="extended-card__visual-hint" aria-hidden="true">
          3D product preview
        </span>
      )}
      <span
        className={`extended-card__scene extended-card__scene--${item.visual}${animationRun ? ' extended-card__scene--playing' : ''}`}
        key={`${item.visual}-${animationRun}`}
      >
        {item.visual === 'vanity' && (
          <span className="extended-card__vanity">
            <span className="extended-card__basin" />
            <span className="extended-card__counter" />
            <span className="extended-card__cabinet">
              <span className="extended-card__drawer-interior">
                <i />
                <i />
              </span>
              <span className="extended-card__drawer-front">
                <i />
              </span>
            </span>
          </span>
        )}
        {item.visual === 'wardrobes' && (
          <span className="extended-card__wardrobe">
            <i />
            <i />
          </span>
        )}
        {item.visual === 'kitchen' && (
          <span className="extended-card__kitchen">
            <span className="extended-card__kitchen-run">
              <span className="kitchen-door">
                <i />
              </span>

              <span className="kitchen-door">
                <i />
              </span>

              <span className="kitchen-door">
                <i />
              </span>
            </span>
            <span className="extended-card__kitchen-island">
              <i />
            </span>
          </span>
        )}
        {item.visual === 'panels' && (
          <span className="extended-card__surface-display">
            <span className="extended-card__surface-backdrop" />
            <span className="extended-card__swatches">
              <i />
              <i />
              <i />
            </span>
          </span>
        )}
        {item.visual === 'tv-unit' && (
          <span className="extended-card__tv-unit">
            <span className="extended-card__tv-screen" />
            <span className="extended-card__tv-console">
              <i />
              <i />
              <i />
            </span>
          </span>
        )}
      </span>
    </div>
  )
}

export default ProductArtwork
