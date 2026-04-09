import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { clearAuthToken } from '../../utils/authStorage.js'

function Navbar() {
  const navigate = useNavigate()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    clearAuthToken()
    navigate('/login', { replace: true })
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <header className="border-b border-black/10 bg-white p-3.5">
      <div className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-2.5">
        <div className="rounded-full bg-black px-3.5 py-1.5 text-sm font-bold text-white">Fit</div>
        <div className="hidden rounded-full border border-black/15 px-3.5 py-2.5 text-sm text-black/70 md:block">
          Search...
        </div>

        <button
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-black lg:hidden"
          type="button"
          aria-label="Open navigation menu"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          <span className="relative block h-3.5 w-4">
            <span className="absolute left-0 top-0 block h-0.5 w-4 bg-black" />
            <span className="absolute left-0 top-1.5 block h-0.5 w-4 bg-black" />
            <span className="absolute left-0 top-3 block h-0.5 w-4 bg-black" />
          </span>
        </button>

        <button
          className="rounded-full bg-lime-400 px-4 py-2 text-sm font-bold text-black transition hover:bg-lime-500"
          onClick={handleLogout}
          type="button"
        >
          Logout
        </button>
      </div>

      <div className="mt-2 rounded-full border border-black/15 px-3.5 py-2.5 text-sm text-black/70 md:hidden">
        Search...
      </div>

      <nav className="mt-3 hidden items-center gap-3 text-sm font-medium text-black/75 lg:flex">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>

      {isMobileMenuOpen ? (
        <nav className="mt-3 grid gap-2 rounded-xl border border-black/10 p-3 text-sm font-medium text-black/80 lg:hidden">
          <NavLink to="/" end onClick={closeMobileMenu}>
            Home
          </NavLink>
          <NavLink to="/products" onClick={closeMobileMenu}>
            Products
          </NavLink>
          <NavLink to="/about" onClick={closeMobileMenu}>
            About
          </NavLink>
          <NavLink to="/contact" onClick={closeMobileMenu}>
            Contact
          </NavLink>
        </nav>
      ) : null}
    </header>
  )
}

export default Navbar