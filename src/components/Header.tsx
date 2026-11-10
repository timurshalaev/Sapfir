import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getCurrentUser, signOut } from '../lib/auth'
import { useTheme } from '../hooks/useTheme'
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
  const { dark, toggle } = useTheme()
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
<div className="hidden md:flex items-center gap-3">
  {user ? (
    <>
      <Link to="/my-orders" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900">
        Мои заказы
      </Link>
      <button onClick={handleLogout} className="text-sm font-medium text-slate-500 hover:text-slate-800">
        Выйти
      </button>
    </>
  ) : (
    <Link to="/login" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900">
      Войти
    </Link>
  )}

  {/* ===== КНОПКА ТЕМЫ ===== */}
  <button
    onClick={toggle}
    aria-label="Сменить тему"
    className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-600 flex items-center justify-center text-slate-600 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
  >
    {dark ? (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ) : (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    )}
  </button>

  <Link
    to="/order"
    className="inline-flex items-center bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium px-5 py-2.5 rounded-full transition"
  >
    Оставить заявку
  </Link>
</div>
             
            </div>
          </div>
        )}

      </div>
    </header>
  )
}