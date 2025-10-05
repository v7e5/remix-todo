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
  post(request, 'category/list', {id: +params.id})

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
      className='category_d'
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

      <input type='hidden' name='_action' value='edit' />

      <input type='hidden' name='id' value={data.id} />
      <fieldset data-state={nav.state} data-error={actionData?.error}>
        <legend>Edit category</legend>
        <label>
          name
          <input
            name='name'
            type='text'
            defaultValue={data.name}
            autoComplete='off'
          />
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
          <button type='submit'>save</button>
        </div>
      </fieldset>
    </Form>
  )
})

export {
  loader,
  Z as default
}
