import {memo, useCallback, useState} from 'react'
import {
  Form,
  Link,
  useActionData,
  useLoaderData,
  useNavigation
} from 'react-router'

import {post} from '~/util/util.server'

const loader = async ({request, params}) =>
  post(request, 'user/list', {id: +params.id})

const state = {
  idle: true,
  submitting: false,
  loading: false
}

const Z = memo(() => {
  const data = useLoaderData()[0]
  const actionData = useActionData()
  const nav = useNavigation()

  const [color, setColor] = useState('#' + data.color)

  const changeColor = useCallback(ev => {
    setColor(
      () => (!ev.target.value.startsWith('#') ? '#' : '') + ev.target.value
    )
  }, [])

  return (
    <Form
      className='user_d'
      disabled={state[nav.state]}
      style={{'--c': 0}}
      method='POST'
      action='..'>
      <input
        type='hidden'
        name='_ty'
        value={JSON.stringify({
          id: 'd'
        })}
      />

      <input type='hidden' name='_action' value='del' />
      <input type='hidden' name='id' value={data.id} />

      <fieldset data-state={nav.state} data-error={actionData?.error}>
        <legend>Delete user</legend>

        <p>
          Delete <strong>{data.username}</strong>?
        </p>

        <div>
          <Link to='../'>back</Link>
          <button type='submit'>Delete</button>
        </div>
      </fieldset>
    </Form>
  )
})

export {
  loader,
  Z as default
}
