export default function MarqueeText({ items = [], speed = 30, reverse = false, className = '' }) {
  const repeated = [...items, ...items, ...items, ...items]
  return (
    <div className={`marquee-outer overflow-hidden ${className}`}>
      <div
        className="marquee-inner"
        style={{ animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {repeated.map((item, i) => (
          <span key={i} className="marquee-item">
            {item}
            <span className="marquee-dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
