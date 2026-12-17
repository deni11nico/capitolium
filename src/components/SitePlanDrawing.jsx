import { useId } from 'react'
import { Link } from 'react-router-dom'
import {
  STREET_ANGLE,
  TEN_METRES,
  VIEWBOX,
  apartments,
  building,
  entrance,
  gang,
  greenSpace,
  labels,
  lot,
  toPoints,
} from '../data/sitePlan.js'

// The street's north edge runs along the lot's south side, through point 13,
// and carries on past both ends of the drawing.
const slope = Math.tan((STREET_ANGLE * Math.PI) / 180)
const streetY = (x) => 745 + (x - 108) * slope
const STREET_WIDTH = 105
const street = toPoints([
  [-20, streetY(-20)],
  [VIEWBOX.width + 20, streetY(VIEWBOX.width + 20)],
  [VIEWBOX.width + 20, streetY(VIEWBOX.width + 20) + STREET_WIDTH],
  [-20, streetY(-20) + STREET_WIDTH],
])

/**
 * The property drawn from its cadastral plan: lot, courtyard, green space,
 * the gang and each apartment as a link to its page.
 *
 * `active` is the slug being pointed at, here or in the legend beside it, and
 * `onActivate` reports a new one (null when the pointer leaves).
 */
export default function SitePlanDrawing({ units, active, onActivate, t, title }) {
  const ids = useId()
  const hatchId = `${ids}-hatch`
  const arrowId = `${ids}-arrow`
  const titleId = `${ids}-title`
  const streetFadeId = `${ids}-street`

  const [scaleX, scaleY] = labels.scale
  const [northX, northY] = labels.north

  return (
    <svg
      viewBox={`0 0 ${VIEWBOX.width} ${VIEWBOX.height}`}
      className="block h-auto w-full font-sans select-none"
      role="group"
      aria-labelledby={titleId}
    >
      <title id={titleId}>{title}</title>

      <defs>
        <pattern id={hatchId} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="#c7d6c6" strokeWidth="3" />
        </pattern>
        {/* The street runs on past the drawing, so its ends fade rather than stop. */}
        <linearGradient id={streetFadeId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e8e4db" stopOpacity="0" />
          <stop offset="0.12" stopColor="#e8e4db" />
          <stop offset="0.85" stopColor="#e8e4db" />
          <stop offset="1" stopColor="#e8e4db" stopOpacity="0" />
        </linearGradient>
        <marker id={arrowId} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#a98d47" />
        </marker>
      </defs>

      {/* Street */}
      <polygon points={street} fill={`url(#${streetFadeId})`} />
      <text
        transform={`translate(${labels.street[0]} ${labels.street[1]}) rotate(${STREET_ANGLE})`}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="21"
        letterSpacing="3"
        fill="rgba(26,28,25,0.55)"
        fontWeight="500"
      >
        {t.street.toUpperCase()}
      </text>

      {/* Lot, open ground */}
      <polygon points={toPoints(lot)} fill="#ffffff" />
      <polygon points={toPoints(greenSpace)} fill="#e3ebe3" />
      <text x={labels.green[0]} y={labels.green[1]} textAnchor="middle" fontSize="25" fill="#445a3d" fontStyle="italic">
        {t.green}
      </text>
      <text
        x={labels.courtyard[0]}
        y={labels.courtyard[1]}
        textAnchor="middle"
        fontSize="25"
        fill="rgba(26,28,25,0.45)"
        fontStyle="italic"
      >
        {t.courtyard}
      </text>

      {/* Gang */}
      <polygon points={toPoints(gang)} fill={`url(#${hatchId})`} />

      {/* Apartments */}
      {units.map((unit) => {
        const plan = apartments[unit.slug]
        if (!plan) return null
        const on = active === unit.slug
        return (
          <Link
            key={unit.slug}
            to={unit.href}
            aria-label={unit.ariaLabel}
            onMouseEnter={() => onActivate(unit.slug)}
            onMouseLeave={() => onActivate(null)}
            onFocus={() => onActivate(unit.slug)}
            onBlur={() => onActivate(null)}
            className="cursor-pointer outline-none"
          >
            <polygon
              points={toPoints(plan.shape)}
              className={`transition-[fill] duration-300 ${on ? 'fill-brass-400' : 'fill-forest-200'}`}
              stroke="#ffffff"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <text
              x={plan.label[0]}
              y={plan.label[1]}
              textAnchor="middle"
              dominantBaseline="central"
              className={`font-display lining-nums transition-[fill] duration-300 ${on ? 'fill-forest-900' : 'fill-forest-800'}`}
              fontSize="46"
              fontWeight="600"
              pointerEvents="none"
            >
              {unit.number}
            </text>
          </Link>
        )
      })}

      {/* Walls and fence on top, so the shapes under them read as one building on one lot */}
      <polygon
        points={toPoints(building)}
        fill="none"
        stroke="#263322"
        strokeWidth="3.5"
        strokeLinejoin="round"
        pointerEvents="none"
      />
      <polygon
        points={toPoints(lot)}
        fill="none"
        stroke="#1a1c19"
        strokeWidth="2"
        strokeDasharray="10 6"
        strokeLinejoin="round"
        pointerEvents="none"
      />

      {/* Entrance */}
      <line
        x1={entrance.from[0]}
        y1={entrance.from[1]}
        x2={entrance.to[0]}
        y2={entrance.to[1]}
        stroke="#a98d47"
        strokeWidth="4"
        strokeLinecap="round"
        markerEnd={`url(#${arrowId})`}
        pointerEvents="none"
      />
      <text
        transform={`translate(${labels.entrance[0]} ${labels.entrance[1]}) rotate(${STREET_ANGLE})`}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="19"
        letterSpacing="2"
        fill="#a98d47"
        fontWeight="600"
      >
        {t.entrance.toUpperCase()}
      </text>

      {/* Scale */}
      <g transform={`translate(${scaleX} ${scaleY})`} fill="rgba(26,28,25,0.6)" fontSize="17">
        <rect x="0" y="0" width={TEN_METRES / 2} height="6" fill="#1a1c19" />
        <rect x={TEN_METRES / 2} y="0" width={TEN_METRES / 2} height="6" fill="#ffffff" stroke="#1a1c19" strokeWidth="1.5" />
        <text x="0" y="-8">0</text>
        <text x={TEN_METRES} y="-8" textAnchor="end">
          {t.scale}
        </text>
      </g>

      {/* North */}
      <g transform={`translate(${northX} ${northY})`}>
        <path d="M0 0 L12 34 L0 27 L-12 34 z" fill="#1a1c19" />
        <text x="0" y="58" textAnchor="middle" fontSize="20" fontWeight="600" fill="#1a1c19">
          {t.north}
        </text>
      </g>
    </svg>
  )
}
