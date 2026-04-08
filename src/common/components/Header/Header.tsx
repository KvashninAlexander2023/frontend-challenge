
import { NavLink } from 'react-router-dom'
import s from './Header.module.css'
import clsx from 'clsx'


export function Header({ className = '', ...rest }) {

    const getNavLinkStyle = ({ isActive }: { isActive: boolean }) => 
    isActive ? `${s.linkBtn} ${s.active}` : s.linkBtn 

  return (
    <header className={clsx(className, s.header)} {...rest}>
      <nav className={s.nav} aria-label="навигация">
        <ul className={s.ul}>
          <li>
            <NavLink to="/" className={getNavLinkStyle}>
              Все котики</NavLink>
          </li>
          <li>
            <NavLink to="/LikedCats" className={getNavLinkStyle}>Любимые котики</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}
