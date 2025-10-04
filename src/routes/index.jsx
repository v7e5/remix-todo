import {memo} from 'react'
import {Link} from 'react-router'

const Z = memo(() => {
  return (
    <section>
      <div data-tag='Unauthenticated routes'>
        <nav>
          <Link to='/ks'>kitchen sink</Link>
          <Link to='/collatz'>collatz / hailstone / 3n + 1</Link>
          <Link to='/env'>env</Link>
          <Link to='/now'>now</Link>
          <Link to='/ecco'>echo</Link>
          <Link to='/cg'>cg</Link>
          <Link to='/img'>img</Link>
          <Link to='/pdf'>pdf</Link>
          <Link to='/login'>login</Link>
        </nav>
      </div>

      <div data-tag='Authenticated routes'>
        <nav>
          <Link to='/todos'>todos</Link>
          <Link to='/categories'>categories</Link>
          <Link to='/users'>users</Link>
          <Link to='/profile'>profile</Link>
          <Link to='/logout'>logout</Link>
        </nav>
      </div>
    </section>
  )
})

export {
  Z as default
}
