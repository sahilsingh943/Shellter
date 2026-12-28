/** Flies to the right; its flame grows with `--thrust`, 0 to 1. */
export function Rocket() {
  return (
    <span className="ospage-rocket" aria-hidden="true">
      <i className="ospage-flame" />
      <svg viewBox="0 0 44 28" width="44" height="28">
        <path d="M12 9 4 2H15L22 8ZM12 19 4 26H15L22 20Z" fill="#e4573d" stroke="#101218" strokeWidth="2" strokeLinejoin="round" />
        <path d="M8 8H24C33 8 39 11 42 14C39 17 33 20 24 20H8C6 16 6 12 8 8Z" fill="#fff" stroke="#101218" strokeWidth="2" strokeLinejoin="round" />
        <path d="M33 9.8C37 11 40 12.6 42 14C40 15.4 37 17 33 18.2Z" fill="#e4573d" />
        <circle cx="25" cy="14" r="3" fill="#7ec4ee" stroke="#101218" strokeWidth="2" />
      </svg>
    </span>
  )
}
