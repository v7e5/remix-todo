import {memo} from 'react'
import {
  Form,
  Link,
  useActionData,
  useLoaderData,
  useNavigation
} from 'react-router'

import {post} from '~/util/util.server'

const loader = async ({request, params}) =>
  post(request, 'todo/list', {id: +params.id})

const state = {
  idle: true,
  submitting: false,
  loading: false
}

const Z = memo(() => {
  const data = useLoaderData().data[0]
  const actionData = useActionData()
  const nav = useNavigation()

  return (
    <Form
      className='todocnt_d'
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
        <legend>Delete TODO?</legend>

        <pre style={{whiteSpace: 'pre-wrap', maxHeight: '20vh'}}>
          {data.task}
        </pre>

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
