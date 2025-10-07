import {memo} from 'react'
import {
  Form,
  Link,
  useActionData,
  useMatches,
  useNavigation
} from 'react-router'

const state = {
  idle: true,
  submitting: false,
  loading: false
}

const Z = memo(() => {
  const {category} = useMatches().at(-2).data

  const actionData = useActionData()
  const nav = useNavigation()

  return (
    <Form
      className='todocnt_d'
      disabled={state[nav.state]}
      style={{'--c': 0}}
      method='POST'
      action='..'>
      <input type='hidden' name='_action' value='add' />

      <fieldset data-state={nav.state} data-error={actionData?.error}>
        <legend>Add TODO</legend>
        <label>
          Todo
          <textarea name='task' />
        </label>
        <label>
          due date
          <input name='due' type='datetime-local' autoComplete='off' />
        </label>
        <label className='todo-filter-b col'>
          categories
          <div>
            {category.map(e => (
              <label key={e.id} style={{backgroundColor: '#' + e.color}}>
                <span>{e.name}</span>
                <input name='categories' defaultValue={e.id} type='checkbox' />
              </label>
            ))}
          </div>
        </label>

        <div>
          <Link to='../'>back</Link>
          <button type='reset'>reset</button>
          <button type='submit'>add</button>
        </div>
      </fieldset>
    </Form>
  )
})

export {
  Z as default
}
