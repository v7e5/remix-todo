import './cat.css'
import {memo} from 'react'
import {Form, Link, Outlet, useLoaderData, useNavigation} from 'react-router'
import {fdo} from '~/util'
import {post} from '~/util/util.server'

const action = async ({request}) => {
  const fd = await request.formData()

  const _action = fd.get('_action')
  fd.delete('_action')

  switch (_action) {
    case 'edit': {
      return post(request, 'category/update', fdo(fd))
    }
    case 'add': {
      return post(request, 'category/create', [fdo(fd)])
    }
    case 'del': {
      return post(request, 'category/delete', fdo(fd))
    }
  }

  return null
}

const loader = async ({request}) =>
  post(request, 'category/list', fdo(new URL(request.url).searchParams))

const state = {
  idle: true,
  submitting: false,
  loading: false
}

const Z = memo(() => {
  const nav = useNavigation()
  const data = useLoaderData()

  if (data?.error === 'verboten') {
    return (
      <>
        <h1
          style={{
            fontSize: '1em',
            margin: '0px 0px 0px 0px',
            paddingBottom: '0px',
            textDecoration: 'underline solid red',
            textUnderlineOffset: '3px'
          }}>
          <span
            style={{
              color: 'red',
              padding: '0 3px',
              marginRight: '3px'
            }}>
            Verboten!
          </span>
          Unauthorized Access
        </h1>
        <pre
          style={{
            margin: '0px',
            fontSize: '1em',
            padding: '3px'
          }}>
          You need to be an admin to do this.
        </pre>
      </>
    )
  }

  return (
    <div className='category'>
      <h1 className='category_a'>categories [{data.length}]</h1>

      <Form
        className='category_b'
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
                type='type'
                autoComplete='off'
                style={{width: '100%'}}
              />
            </label>

            <button>go</button>
          </div>
        </fieldset>
      </Form>

      <div className='category_c'>
        <Link to='./add'>add new category</Link>
      </div>

      <Outlet/>
    </div>
  )
})

export {
  action,
  loader,
  Z as default
}
