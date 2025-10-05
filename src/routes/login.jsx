import {memo} from 'react'
import {Form, useActionData, useLocation, useNavigation} from 'react-router'
import {fdo} from '~/util'
import {is_auth, post} from '~/util/util.server'

const loader = ({request}) =>
  is_auth(request)
    ? new Response(null, {
        status: 302,
        headers: {
          location: new URL(request.url).searchParams.get('rd') ?? '/'
        }
      })
    : null

const action = async ({request}) =>
  post(request, 'login', fdo(await request.formData()))

const state = {
  idle: true,
  submitting: false,
  loading: false
}

const Z = memo(() => {
  const actionData = useActionData()
  const nav = useNavigation()
  const loc = useLocation()

  return (
    <section>
      <Form
        method='POST'
        action={'.' + loc.search}
        disabled={state[nav.state]}
        style={{'--c': 0}}>
        <fieldset data-state={nav.state} data-error={actionData?.error}>
          <legend>login</legend>
          <label>
            username
            <input name='username' type='text' />
          </label>
          <label>
            password
            <input name='password' type='password' autoComplete='off' />
          </label>

          <div>
            <button type='submit'>submit</button>
          </div>
        </fieldset>
      </Form>
    </section>
  )
})

export {
  loader,
  action,
  Z as default
}
