import './PagerControls.css'

/**
 * Prev/next + dot navigation for a `usePager` list. Renders nothing for a
 * single page, so screens with few items look exactly as before.
 */
export function PagerControls({ page, pageCount, onPrev, onNext, onGoTo, label, className = '' }) {
  if (pageCount <= 1) return null

  return (
    <div className={`pager-controls ${className}`.trim()} role="group" aria-label={label}>
      <button type="button" className="pager-arrow" onClick={onPrev} disabled={page === 0} aria-label="Previous page">
        ‹
      </button>
      <div className="pager-dots">
        {Array.from({ length: pageCount }).map((_, i) => (
          <button
            key={i}
            type="button"
            className={`pager-dot ${i === page ? 'is-active' : ''}`}
            aria-label={`Page ${i + 1}`}
            aria-current={i === page}
            onClick={() => onGoTo(i)}
          >
            <span aria-hidden="true" />
          </button>
        ))}
      </div>
      <button
        type="button"
        className="pager-arrow"
        onClick={onNext}
        disabled={page === pageCount - 1}
        aria-label="Next page"
      >
        ›
      </button>
    </div>
  )
}
