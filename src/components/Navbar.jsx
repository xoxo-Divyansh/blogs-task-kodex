import { Link, NavLink } from 'react-router-dom'
import { PenLineIcon } from './IconMark'
import { ThemeToggle } from './ThemeToggle'

export function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link className="brand" to="/" aria-label="Go to home">
          <PenLineIcon className="mark-icon" />
          Inkwell
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          <ThemeToggle />
          <NavLink className="button ghost" to="/login">
            Login
          </NavLink>
          <NavLink className="button primary compact" to="/register">
            Sign Up
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
