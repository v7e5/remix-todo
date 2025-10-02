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
            <ul>
              <li>
                <NavLink to='/'>home</NavLink>
              </li>
              <li>
                <NavLink to='/todos'>todos</NavLink>
              </li>
              <li>
                <NavLink to='/ks'>kitchen sink</NavLink>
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
