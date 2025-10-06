import {memo} from 'react'
import {Form, Link, useActionData, useNavigation} from 'react-router'

const state = {
  idle: true,
  submitting: false,
  loading: false
}

const Z = memo(() => {
  const actionData = useActionData()
  const nav = useNavigation()

  return (
    <Form
      className='user_d'
      disabled={state[nav.state]}
      style={{'--c': 0}}
      method='POST'
      action='..'>
      <input type='hidden' name='_action' value='add' />

      <fieldset data-state={nav.state} data-error={actionData?.error}>
        <legend>Add new user</legend>
        <label>
          name
          <input name='username' type='text' autoComplete='off' />
        </label>

        <label>
          password
          <input name='password' type='text' autoComplete='off' />
        </label>

        <div>
          <Link to='../'>back</Link>
          <button type='submit'>add</button>
        </div>
      </fieldset>
    </Form>
  )
})

export {
  Z as default
}
