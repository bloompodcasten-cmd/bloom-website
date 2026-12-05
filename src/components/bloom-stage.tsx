type BloomStageProps = {
  /** 1–5: from seed to full bloom. */
  stage: 1 | 2 | 3 | 4 | 5;
  className?: string;
};

const petalAngles = {
  half: [-42, 0, 42],
  full: [0, 60, 120, 180, 240, 300],
};

/**
 * Line illustration of a flower unfolding, one stage per module.
 * Decorative only — hidden from assistive technology.
 */
export function BloomStage({ stage, className }: BloomStageProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {stage === 1 && (
        <>
          {/* Home: a shelter arc over a resting seed, roots reaching inward */}
          <path d="M24 46 A16 16 0 0 1 56 46" />
          <path d="M18 56 H62" opacity={0.4} />
          <ellipse cx={40} cy={50} rx={5} ry={4} fill="currentColor" />
          <path d="M40 54 C39 60 35 64 30 71" />
          <path d="M40 54 C41 61 45 65 50 72" />
          <path d="M40 54 V74" />
        </>
      )}

      {stage === 2 && (
        <>
          {/* Release: a sprout opening its leaves, letting fragments drift away */}
          <path d="M18 70 H62" opacity={0.4} />
          <path d="M40 70 V36" />
          <path d="M40 54 C30 50 26 42 27 35 C34 37 39 45 40 54" />
          <path d="M40 48 C50 44 54 36 53 29 C46 31 41 39 40 48" />
          <circle cx={55} cy={20} r={1.6} fill="currentColor" stroke="none" />
          <circle cx={61} cy={13} r={1.2} fill="currentColor" stroke="none" />
          <circle cx={66} cy={7} r={0.9} fill="currentColor" stroke="none" />
        </>
      )}

      {stage === 3 && (
        <>
          {/* Spark: a closed bud with a small star lighting up beside it */}
          <path d="M18 70 H62" opacity={0.4} />
          <path d="M40 70 V40" />
          <path d="M40 60 C33 57 30 51 31 46 C36 48 39 53 40 60" />
          <path d="M40 17 C47 25 46 35 40 40 C34 35 33 25 40 17 Z" />
          <path
            d="M57 8 L58.4 12.6 L63 14 L58.4 15.4 L57 20 L55.6 15.4 L51 14 L55.6 12.6 Z"
            fill="currentColor"
            stroke="none"
          />
        </>
      )}

      {stage === 4 && (
        <>
          {/* Voice: petals opening outward while sound ripples away */}
          <path d="M18 70 H62" opacity={0.4} />
          <path d="M40 70 V36" />
          <path d="M40 58 C49 55 52 49 51 44 C46 46 41 51 40 58" />
          {petalAngles.half.map((angle) => (
            <ellipse
              key={angle}
              cx={40}
              cy={23}
              rx={4.5}
              ry={10}
              transform={`rotate(${angle} 40 33)`}
            />
          ))}
          <circle cx={40} cy={33} r={2.2} fill="currentColor" stroke="none" />
          <path d="M58 22 Q63 28 58 34" />
          <path d="M63 18 Q71 28 63 38" opacity={0.6} />
        </>
      )}

      {stage === 5 && (
        <>
          {/* Power: a full bloom, standing tall */}
          <path d="M18 74 H62" opacity={0.4} />
          <path d="M40 74 V39" />
          <path d="M40 62 C31 59 28 53 29 48 C34 50 39 55 40 62" />
          <path d="M40 56 C49 53 52 47 51 42 C46 44 41 49 40 56" />
          {petalAngles.full.map((angle) => (
            <ellipse
              key={angle}
              cx={40}
              cy={17}
              rx={4.5}
              ry={9}
              transform={`rotate(${angle} 40 28)`}
            />
          ))}
          <circle cx={40} cy={28} r={4} fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  );
}
