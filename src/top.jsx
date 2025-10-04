import {memo} from 'react'
import {Form, Link, useLocation, useMatches} from 'react-router'

const Z = memo(() => {
  const loc = useLocation()
  const user = useMatches()[0].data?.user

  return (
    <header>
      <Link to='/'>~/</Link>
      {user !== undefined ? (
        <>
          <Link to='/profile'>&#128100; {user.name}</Link>
          <Form method='POST' action='/logout'>
            <button type='submit'>logout</button>
          </Form>
        </>
      ) : (
        loc.pathname !== '/login' && <Link to='/login'>login</Link>
      )}
      <label htmlFor='menu_3790409891'>menu</label>
    </header>
  )
})

export {
  Z as default
}
