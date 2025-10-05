import {memo, useCallback, useState} from 'react'
import {Form, Link, useActionData, useNavigation} from 'react-router'

const state = {
  idle: true,
  submitting: false,
  loading: false
}

const Z = memo(() => {
  const actionData = useActionData()
  const nav = useNavigation()

  const [color, setColor] = useState('#00ff00')

  const changeColor = useCallback(ev => {
    setColor(
      () => (!ev.target.value.startsWith('#') ? '#' : '') + ev.target.value
    )
  }, [])

  return (
    <Form
      className='category_d'
      disabled={state[nav.state]}
      style={{'--c': 0}}
      method='POST'
      action='..'>
      <input type='hidden' name='_action' value='add' />

      <fieldset data-state={nav.state} data-error={actionData?.error}>
        <legend>Add new category</legend>
        <label>
          name
          <input name='name' type='text' autoComplete='off' />
        </label>

        <label>
          color hex
          <input type='color' value={color} onChange={changeColor} />
          <input
            name='color'
            type='text'
            value={color}
            onChange={changeColor}
            maxLength={7}
          />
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
