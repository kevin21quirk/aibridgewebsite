// Native <details> so every answer is in the HTML (readable by crawlers and screen readers)
// and the component needs no JavaScript to work.
export default function Faq({ items, accent = '#0EA5E9' }) {
  return (
    <div className="faq" style={{ '--faq': accent }}>
      {items.map(({ q, a }, i) => (
        <details key={q} className="faq-item">
          <summary>
            <span className="faq-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <h3>{q}</h3>
            <span className="faq-mark" aria-hidden="true">+</span>
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  )
}
