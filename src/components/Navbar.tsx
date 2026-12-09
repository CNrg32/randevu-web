import { Link, NavLink } from 'react-router-dom'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
  }`

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4">
        <Link to="/" className="mr-auto flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-lg text-white">📅</span>
          <span className="text-lg font-extrabold tracking-tight text-slate-900">Randevu</span>
        </Link>
        <NavLink to="/" end className={linkClass}>
          Randevular
        </NavLink>
        <NavLink to="/hakkinda" className={`${linkClass} hidden sm:block`}>
          Hakkında
        </NavLink>
        <Link
          to="/yeni"
          className="ml-1 rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 sm:px-4"
        >
          + <span className="hidden sm:inline">Yeni randevu</span>
          <span className="sm:hidden">Yeni</span>
        </Link>
      </nav>
    </header>
  )
}
