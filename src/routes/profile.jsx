import {memo} from 'react'
import {Form, useActionData, useMatches, useNavigation} from 'react-router'
import {fdo} from '~/util'
import {post} from '~/util/util.server'

const action = async ({request}) =>
  post(request, 'hailstone', fdo(await request.formData()))

const state = {
  idle: true,
  submitting: false,
  loading: false
}

const Z = memo(() => {
  const actionData = useActionData()
  const user = useMatches()[0].data?.user
  const nav = useNavigation()

  return (
    <>
      <h1>{user.name + "'s"} Profile</h1>

      <section>
        <div
          style={{
            '--c': 0,
            display: 'grid',
            maxWidth: 'fit-content',
            backgroundColor: 'white',
            justifyContent: 'center',
            alignContent: 'center',
            fontSize: '10em'
          }}>
          &#128100;
        </div>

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
            <legend>Reset password</legend>
            <label>
              New password
              <input name='password' type='password' autoComplete='off' />
            </label>

            <div>
              <button type='submit'>change passwd</button>
            </div>
          </fieldset>
        </Form>
      </section>
    </>
  )
})

export {
  action,
  Z as default
}
