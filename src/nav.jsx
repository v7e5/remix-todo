import {memo} from 'react'
import {NavLink} from 'react-router'

const Z = memo(() => {
  return (
    <>
      <input type='checkbox' id='menu_3790409891' style={{display: 'none'}} />
      <nav className='header_nav'>
        <button
          style={{
            border: 'none',
            opacity: '0',
            width: '100%',
            position: 'sticky',
            top: '0'
          }}>
          &nbsp;
        </button>
        <ul>
          <li>
            <strong>Unauthenticated</strong>
          </li>
          <li>
            <ul>
              <li>
                <NavLink to='/'>home</NavLink>
              </li>
              <li>
                <NavLink to='/ks'>kitchen sink</NavLink>
              </li>
              <li>
                <NavLink to='/collatz'>collatz / hailstone / 3n + 1</NavLink>
              </li>
              <li>
                <NavLink to='/env'>env</NavLink>
              </li>
              <li>
                <NavLink to='/now'>now</NavLink>
              </li>
              <li>
                <NavLink to='/ecco'>echo</NavLink>
              </li>
              <li>
                <NavLink to='/cg'>cg</NavLink>
              </li>
              <li>
                <NavLink to='/img'>img</NavLink>
              </li>
              <li>
                <NavLink to='/pdf'>pdf</NavLink>
              </li>
            </ul>
          </li>
          <li>
            <strong>Authenticated</strong>
          </li>
          <li>
            <ul>
              <li>
                <NavLink to='/todos'>todos</NavLink>
              </li>
              <li>
                <NavLink to='/categories'>categories</NavLink>
              </li>
              <li>
                <NavLink to='/users'>users</NavLink>
              </li>
              <li>
                <NavLink to='/profile'>profile</NavLink>
              </li>
            </ul>
          </li>
        </ul>
      </nav>
    </>
  )
})

export {
  Z as default
}
