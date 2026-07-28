import { useId } from 'react'
import { ArrowDown } from 'lucide-react'

export default function RotatingBadge({ text = 'SCROLL TO EXPLORE · AI BRIDGE · ', size = 110 }) {
  const id = useId()
  return (
    <div className="rot-badge">
      <svg viewBox="0 0 200 200" width={size} height={size} aria-hidden>
        <defs>
          <path
            id={`cp-${id}`}
            d="M 100,100 m -72,0 a 72,72 0 1,1 144,0 a 72,72 0 1,1 -144,0"
          />
        </defs>
        <text fontSize="11.5" fontWeight="700" letterSpacing="3.5" fontFamily="Inter, system-ui, sans-serif">
          <textPath href={`#cp-${id}`}>{text}{text}</textPath>
        </text>
      </svg>
      <div className="rot-badge-center">
        <ArrowDown size={14} color="var(--mint)" />
      </div>
    </div>
  )
}
