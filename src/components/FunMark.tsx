interface Geometry {
  size: number
  radius: number
  stroke: number
  fontSize: number
  textY: number
  hand?: { x: number; y: number }
}

const VARIANTS = {
  /** Small, with a heavy ring so that it stays readable. */
  icon: { size: 34, radius: 13, stroke: 2.5, fontSize: 10, textY: 21 },
  /** Large, with a clock hand. */
  logo: {
    size: 180,
    radius: 62,
    stroke: 6,
    fontSize: 30,
    textY: 100,
    hand: { x: 128, y: 58 },
  },
  /** Large and faint, for behind text. */
  watermark: { size: 220, radius: 86, stroke: 7, fontSize: 46, textY: 128 },
} satisfies Record<string, Geometry>

interface FunMarkProps {
  variant: keyof typeof VARIANTS
}

/** The FUN emblem, drawn in the current text colour. */
export default function FunMark({ variant }: FunMarkProps) {
  const { size, radius, stroke, fontSize, textY, hand }: Geometry =
    VARIANTS[variant]
  const center = size / 2

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      aria-hidden="true"
    >
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth={stroke}
      />
      {hand && (
        <line
          x1={center}
          y1={center}
          x2={hand.x}
          y2={hand.y}
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
        />
      )}
      <text
        x={center}
        y={textY}
        textAnchor="middle"
        fontFamily="JetBrains Mono"
        fontWeight="800"
        fontSize={fontSize}
        fill="currentColor"
      >
        FUN
      </text>
    </svg>
  )
}
