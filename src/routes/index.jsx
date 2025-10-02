import {memo} from 'react'

const Z = memo(() => {
  return (
    <section>
      <div data-tag='Unauthenticated routes'>
        <nav>
          <a>hailstone</a>
          <a>env</a>
          <a>now</a>
          <a>ecco</a>
          <a>cg</a>
          <a>img</a>
          <a>pdf</a>
          <a>login</a>
        </nav>
      </div>

      <div data-tag='Authenticated routes'>
        <nav>
          <a>todos</a>
          <a>categories</a>
          <a>users</a>
          <a>logout</a>
        </nav>
      </div>
    </section>
  )
})

export {
  Z as default
}
