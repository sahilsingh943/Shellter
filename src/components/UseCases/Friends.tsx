/** Own drawings, 64 x 64; the card supplies the round background, stroke and fill. */
function Eyes({ x, y }: { x: number; y: number }) {
  return (
    <g className="use-case-eyes">
      <circle cx={x - 4} cy={y} r="2" />
      <circle cx={x + 4} cy={y} r="2" />
    </g>
  )
}

export function MonitorFriend() {
  return (
    <>
      <path d="M28 41h8l2 8H26z" />
      <path d="M22 49.5h20" />
      <rect x="13" y="17" width="38" height="25" rx="4" />
      <path d="M13 36h38" />
      <Eyes x={32} y={27} />
    </>
  )
}

export function LaptopFriend() {
  return (
    <>
      <rect x="17" y="19" width="30" height="22" rx="3" />
      <path d="M11 41h42l-3 6H14z" />
      <Eyes x={27} y={30} />
      <path className="use-case-bolt" d="m42 9-8 12h6l-2 9 9-13h-6z" />
    </>
  )
}

export function WindowStack() {
  return (
    <>
      <rect x="23" y="13" width="29" height="22" rx="3" />
      <rect x="17" y="20" width="29" height="22" rx="3" />
      <rect x="11" y="27" width="30" height="23" rx="3" />
      <path d="M11 33h30" />
      <Eyes x={26} y={41} />
    </>
  )
}

export function GrowingShell() {
  return (
    <>
      <path d="M29 15a17 17 0 1 0 17 20h7c1-12-9-20-24-20z" />
      <path d="M28 34 19 18M28 34l-16-3M28 34 16 44M28 34l1 15" />
      <Eyes x={39} y={27} />
    </>
  )
}

export function TicketFriend() {
  return (
    <g transform="rotate(-10 32 32)">
      <path d="M14 20h36a2 2 0 0 1 2 2v6a4.5 4.5 0 0 0 0 9v6a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2v-6a4.5 4.5 0 0 0 0-9v-6a2 2 0 0 1 2-2z" />
      <path d="M41 21v23" strokeDasharray="3 4" />
      <Eyes x={27} y={32} />
    </g>
  )
}
