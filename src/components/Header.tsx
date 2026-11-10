import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getCurrentUser, signOut } from '../lib/auth'

const links = [
  { to: '/services', label: 'Услуги' },
  { to: '/calculator', label: 'Калькулятор' },
  { to: '/requirements', label: 'Макеты' },
  { to: '/status', label: 'Статус' },
  { to: '/portfolio', label: 'Работы' },
  { to: '/reviews', label: 'Отзывы' },
]

export default function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    getCurrentUser().then(setUser)
  }, [location])

  const handleLogout = async () => {
    await signOut()
    setUser(null)
    navigate('/')
  }

  return (
    <header className="bg-white/90 backdrop-blur-md border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SP</span>
            </div>
            <span className="font-semibold text-slate-900 tracking-tight">SilkPrint</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.to
                    ? 'text-violet-600'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <Link
                  to="/my-orders"
                  className="text-sm font-medium text-slate-600 hover:text-slate-900"
                >
                  Мои заказы
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-sm font-medium text-slate-500 hover:text-slate-800"
                >
                  Выйти
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                Войти
              </Link>
            )}

            <Link
              to="/order"
              className="inline-flex items-center bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium px-5 py-2.5 rounded-full transition"
            >
              Оставить заявку
            </Link>
          </div>

          {/* Mobile button */}
          <button className="md:hidden p-2 text-slate-600" onClick={() => setOpen(!open)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden pb-4 border-t border-slate-100">
            <div className="flex flex-col gap-1 pt-3">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 text-sm font-medium text-slate-700 rounded-lg hover:bg-slate-50"
                >
                  {link.label}
                </Link>
              ))}

              {user ? (
                <>
                  <Link
                    to="/my-orders"
                    onClick={() => setOpen(false)}
                    className="px-3 py-2.5 text-sm font-medium text-slate-700 rounded-lg hover:bg-slate-50"
                  >
                    Мои заказы
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout()
                      setOpen(false)
                    }}
                    className="px-3 py-2.5 text-sm font-medium text-slate-700 text-left rounded-lg hover:bg-slate-50"
                  >
                    Выйти
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 text-sm font-medium text-slate-700 rounded-lg hover:bg-slate-50"
                >
                  Войти
                </Link>
              )}

              <Link
                to="/order"
                onClick={() => setOpen(false)}
                className="mt-2 mx-3 text-center bg-violet-600 text-white text-sm font-medium py-2.5 rounded-full"
              >
                Оставить заявку
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}