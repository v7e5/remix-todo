import './todo.css'
import {memo} from 'react'
import {Form, Link, Outlet, useLoaderData, useNavigation} from 'react-router'
import {fdo} from '~/util'
import {post} from '~/util/util.server'

const loader = async ({request}) =>
  post(request, 'todo/list', fdo(new URL(request.url).searchParams))

const state = {
  idle: true,
  submitting: false,
  loading: false
}

const Z = memo(() => {
  const data = useLoaderData()
  const nav = useNavigation()

  return (
    <div className='todocnt'>
      <h1 className='todocnt_a'>todos [{data.length}]</h1>

      <Form
        className='todocnt_b'
        disabled={state[nav.state]}
        style={{'--c': 0}}
        method='GET'
        action='.'>
        <fieldset data-state={nav.state} data-error={data?.error}>
          <legend>search</legend>
          <div>
            <label style={{width: '100%'}}>
              <input
                name='name'
                type='text'
                autoComplete='off'
                style={{width: '100%'}}
              />
            </label>

            <button>go</button>
          </div>
        </fieldset>
      </Form>

      <div className='todocnt_c'>
        <Link to='./add'>add todo</Link>
      </div>

      <Outlet/>
    </div>
  )
})

export {
  loader,
  Z as default
}
