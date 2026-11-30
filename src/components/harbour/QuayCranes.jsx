/** The two gantry cranes, with a container swinging up and down on each cable. */
export default function QuayCranes() {
  return (
    <>
      {/* Legs, cross beams and towers */}
      <g fill="var(--navy)">
        <rect x="566" y="170" width="8" height="160" />
        <rect x="616" y="170" width="8" height="160" />
        <rect x="560" y="236" width="70" height="7" />
        <rect x="591" y="112" width="8" height="52" />
        <rect x="661" y="170" width="8" height="160" />
        <rect x="711" y="170" width="8" height="160" />
        <rect x="655" y="236" width="70" height="7" />
        <rect x="686" y="112" width="8" height="52" />
      </g>

      {/* Cross bracing and boom stays */}
      <path
        d="M570 330L620 243M620 330L570 243M665 330L715 243M715 330L665 243M595 114L376 162M595 114L668 162M690 114L470 162M690 114L762 162"
        stroke="var(--navy)"
        strokeWidth="2.5"
      />

      {/* Booms reaching over the water */}
      <rect x="370" y="160" width="300" height="11" fill="var(--accent)" />
      <rect x="465" y="160" width="300" height="11" fill="var(--accent)" opacity=".85" />

      {/* Operator cabins */}
      <rect x="578" y="172" width="30" height="18" rx="2" fill="#fff" />
      <rect x="673" y="172" width="30" height="18" rx="2" fill="#fff" />

      {/* Hoisted containers (cables are clipped so they start under the booms) */}
      <g clipPath="url(#cb)">
        <g className="hoist">
          <rect x="434" y="-200" width="2" height="446" fill="#14243a" />
          <rect x="417" y="246" width="36" height="4" fill="#14243a" />
          <rect x="419" y="250" width="32" height="15" fill="#e0901a" className="bx" />
        </g>
        <g className="hoist" style={{ animationDelay: '-2.5s' }}>
          <rect x="529" y="-200" width="2" height="446" fill="#14243a" />
          <rect x="512" y="246" width="36" height="4" fill="#14243a" />
          <rect x="514" y="250" width="32" height="15" fill="#0c9fc1" className="bx" />
        </g>
      </g>
    </>
  );
}
