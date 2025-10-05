import {memo} from 'react'
import {Form, useActionData, useNavigation} from 'react-router'
import {delay, fdo} from '~/util'
import {post} from '~/util/util.server'

const action = async ({request}) =>
  delay(post(request, 'hailstone', fdo(await request.formData())), 0)

const state = {
  idle: true,
  submitting: false,
  loading: false
}

const Z = memo(() => {
  const actionData = useActionData()
  const nav = useNavigation()

  return (
    <div
      style={{
        maxWidth: 'max-content',
        margin: '0 auto'
      }}>
      <h1>collatz / hailstone / 3n + 1 sequence</h1>

      <section>
        <Form
          disabled={state[nav.state]}
          style={{'--c': 0}}
          method='POST'
          action='.'>
          <input
            type='hidden'
            name='_ty'
            value={JSON.stringify({
              n: 'd'
            })}
          />
          <fieldset data-state={nav.state} data-error={actionData?.error}>
            <legend>Enter a positive number</legend>
            <label>
              n
              <input name='n' type='number' autoComplete='off' min='1' />
            </label>

            <div>
              <button type='submit'>submit</button>
            </div>
          </fieldset>
        </Form>
        <pre style={{'--c': 0}} data-state={nav.state}>
          {JSON.stringify(actionData, null, 2)}
        </pre>
      </section>
    </div>
  )
})

export {
  action,
  Z as default
}
