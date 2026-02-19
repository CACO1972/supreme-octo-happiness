import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { WHATSAPP } from '@/lib/constants'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isHome ? 'bg-transparent' : 'bg-miro-black/90 backdrop-blur-xl border-b border-white/[0.04]'
    }`}>
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <div className="w-8 h-8 bg-miro-gold rounded-lg flex items-center justify-center">
            <span className="font-display font-bold text-miro-black text-sm">M</span>
          </div>
          <span className="font-display text-lg font-semibold tracking-wide">Clínica Miró</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          <NavLink to="/nuevo">Evaluación IA</NavLink>
          <NavLink to="/segunda-opinion">Segunda Opinión</NavLink>
          <NavLink to="/antiguo">Portal Paciente</NavLink>
          <a
            href={WHATSAPP.waLinkNuevos('Hola, quiero agendar una evaluación')}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 flex items-center gap-2 btn-gold text-sm !px-5 !py-2.5"
          >
            <Phone size={14} />
            Contactar
          </a>
        </nav>

        {/* Mobile toggle */}
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-miro-black/95 backdrop-blur-xl border-t border-white/[0.04] animate-fade-in">
          <div className="px-5 py-6 flex flex-col gap-2">
            <MobileNavLink to="/nuevo" onClick={() => setOpen(false)}>Evaluación con IA</MobileNavLink>
            <MobileNavLink to="/segunda-opinion" onClick={() => setOpen(false)}>Segunda Opinión</MobileNavLink>
            <MobileNavLink to="/antiguo" onClick={() => setOpen(false)}>Portal Paciente</MobileNavLink>
            <a
              href={WHATSAPP.waLinkNuevos('Hola, quiero agendar una evaluación')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold text-center mt-3 text-sm"
              onClick={() => setOpen(false)}
            >
              Contactar por WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  const { pathname } = useLocation()
  const active = pathname === to
  return (
    <Link
      to={to}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
        active ? 'text-miro-gold bg-miro-gold/10' : 'text-miro-gray hover:text-miro-white'
      }`}
    >
      {children}
    </Link>
  )
}

function MobileNavLink({ to, children, onClick }: { to: string; children: React.ReactNode; onClick: () => void }) {
  const { pathname } = useLocation()
  const active = pathname === to
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`px-4 py-3.5 rounded-xl text-base font-medium transition-colors ${
        active ? 'text-miro-gold bg-miro-gold/10' : 'text-miro-white/80 hover:bg-white/[0.04]'
      }`}
    >
      {children}
    </Link>
  )
}
