import {memo} from 'react'
import {
  Form,
  Link,
  useActionData,
  useLoaderData,
  useMatches,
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

const X = ({data}) => <pre>{JSON.stringify(data, null, 2)}</pre>

const Z = memo(() => {
  const data = useLoaderData().data[0]
  const actionData = useActionData()
  const nav = useNavigation()

  const {category} = useMatches().at(-2).data

  const selected_cats = JSON.parse(data.categories)?.map(e => e.id) ?? []

  //return <X data={data}/>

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
          id: 'd',
          done: 'b'
        })}
      />
      <input type='hidden' name='_action' value='edit' />
      <input type='hidden' name='id' value={data.id} />

      <fieldset data-state={nav.state} data-error={actionData?.error}>
        <legend>Edit TODO</legend>

        <div className='todo-filter-a'>
          <label>
            pending
            <input
              name='done'
              defaultChecked={data.done === 0}
              defaultValue='false'
              type='radio'
            />
          </label>

          <label>
            done
            <input
              name='done'
              defaultChecked={data.done === 1}
              defaultValue='true'
              type='radio'
            />
          </label>
        </div>

        <label>
          Todo
          <textarea name='task' defaultValue={data.task} />
        </label>

        <label>
          due date
          <input
            name='due'
            type='datetime-local'
            defaultValue={new Date(data.due_unix_timestamp * 1000)
              .toISOString()
              .slice(0, 16)}
            autoComplete='off'
          />
        </label>

        <label className='todo-filter-b col'>
          categories
          <div>
            {category.map(e => (
              <label key={e.id} style={{backgroundColor: '#' + e.color}}>
                <span>{e.name}</span>
                <input
                  name='categories'
                  defaultValue={e.id}
                  type='checkbox'
                  defaultChecked={selected_cats.includes(e.id)}
                />
              </label>
            ))}
          </div>
        </label>

        <div>
          <Link to='../'>back</Link>
          <button type='reset'>reset</button>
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
