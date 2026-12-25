import { Link } from 'react-router-dom'

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link className="navbar-brand" to="/" onClick={onClick}>
      <img className="navbar-brand-mark" src="/icons/shelter.svg" width={36} height={36} alt="" />
      <span>Shellter</span>
    </Link>
  )
}
