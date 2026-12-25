import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Brand } from '../Navbar'
import { AuthWaves } from './AuthWaves'
import { CloudOrbit } from './CloudOrbit'

export function AuthShowcase() {
  return (
    <div className="relative isolate grid grid-cols-[1fr_44%] items-center gap-x-3 overflow-hidden bg-(--muted) px-6 pt-4 pb-14 md:flex md:flex-col md:items-stretch md:px-[clamp(2rem,4vw,3.25rem)] md:pt-6 md:pb-[clamp(2rem,4vw,3.25rem)]">
      <AuthWaves />
      <Link
        to="/"
        className="group col-span-2 -ml-2 inline-flex h-10 items-center gap-2 justify-self-start rounded-(--radius-control) px-2 text-sm font-medium text-(--muted-foreground) transition-colors hover:text-(--foreground) motion-reduce:transition-none md:self-start"
      >
        <ArrowLeft className="transition-transform duration-200 group-hover:-translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" size={16} aria-hidden="true" />
        Back to Home
      </Link>
      <div className="mt-2 md:mt-3">
        <div className="origin-top-left md:scale-140"><Brand /></div>
        <p className="mt-5 text-[1.375rem] leading-[1.3] font-[430] tracking-[-0.03em] text-(--foreground) md:mt-[clamp(2.5rem,4.6vw,3.75rem)] md:text-[clamp(1.875rem,3.6vw,2.875rem)]">
          Your workspace.<br />Anywhere.
        </p>
        <span className="mt-4 block h-1 w-10 rounded-full bg-(--primary) md:mt-6 md:h-1.5 md:w-16" />
      </div>
      <div className="md:mt-3 md:mr-[2%] md:ml-auto md:w-[78%]"><CloudOrbit /></div>
    </div>
  )
}
