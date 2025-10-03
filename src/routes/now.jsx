import {memo} from 'react'
import {Form, useActionData, useNavigation} from 'react-router'
import {delay, fdo} from '~/util'
import {post} from '~/util/util.server'

const action = async ({request}) =>
  delay(post(request, 'now', fdo(await request.formData())), 0)

const state = {
  idle: true,
  submitting: false,
  loading: false
}

const Z = memo(() => {
  const actionData = useActionData()
  const nav = useNavigation()

  return (
    <section>
      <Form
        disabled={state[nav.state]}
        style={{'--c': 0}}
        method='POST'
        action='./'>
        <input
          type='hidden'
          name='_ty'
          value={JSON.stringify({
            n: 'd'
          })}
        />
        <fieldset data-state={nav.state} data-error={actionData?.error}>
          <button type='submit'>get times NOW</button>
        </fieldset>
      </Form>

      <pre style={{'--c': 0}} data-state={nav.state}>
        {JSON.stringify(actionData, null, 2)}
      </pre>
    </section>
  )
})

export {
  action,
  Z as default
}
