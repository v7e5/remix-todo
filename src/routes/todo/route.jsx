import './todo.css'
import {memo} from 'react'
import {Form, Link, Outlet, useLoaderData, useNavigation} from 'react-router'
import {fdo} from '~/util'
import {post} from '~/util/util.server'

const action = async ({request}) => {
  const fd = await request.formData()

  const _action = fd.get('_action')
  fd.delete('_action')

  const o = fdo(fd)

  if (o['due'] !== undefined) {
    o['due'] = Math.floor(new Date(o['due']).getTime() / 1000)
  }

  if (o['categories'] === undefined) {
    o['categories'] = []
  } else if (!Array.isArray(o['categories'])) {
    o['categories'] = [o['categories']]
  }

  switch (_action) {
    case 'add': {
      return post(request, 'todo/create', o)
    }
    case 'edit': {
      return post(request, 'todo/update', o)
    }
    case 'del': {
      return post(request, 'todo/delete', o)
    }
  }

  return null
}

const loader = async ({request}) => {
  const o = fdo(new URL(request.url).searchParams)

  if (o['cursor_init'] !== undefined) {
    o['cursor_init'] = +o['cursor_init']
  }

  if (o['cursor_prev'] !== undefined) {
    o['cursor_prev'] = +o['cursor_prev']
  }

  if (o['cursor_next'] !== undefined) {
    o['cursor_next'] = +o['cursor_next']
  }

  if (o['due_from'] !== undefined) {
    o['due_from'] = Math.floor(new Date(o['due_from']).getTime() / 1000)
  }

  if (o['due_to'] !== undefined) {
    o['due_to'] = Math.floor(new Date(o['due_to']).getTime() / 1000)
  }

  if (o['categories'] !== undefined && !Array.isArray(o['categories'])) {
    o['categories'] = [o['categories']]
  }

  return {
    todo: await (await post(request, 'todo/list', o)).json(),
    category: await (await post(request, 'category/list')).json()
  }
}

const state = {
  idle: true,
  submitting: false,
  loading: false
}

const _ty = JSON.stringify({
  done: 'b',
  categories: 'd'
})

const Z = memo(() => {
  const {todo, category} = useLoaderData()
  const nav = useNavigation()

  return (
    <div className='todocnt'>
      <h1 className='todocnt_a'>todos</h1>
      <Link className='todocnt_b' to='./add'>
        add todo
      </Link>

      <Form
        className='todocnt_c'
        disabled={state[nav.state]}
        style={{'--c': 0}}
        method='GET'
        action=''>
        <input type='hidden' name='_ty' defaultValue={_ty} />

        <fieldset data-state={nav.state}>
          <legend>filter</legend>

          <div className='todo-filter'>
            <div className='todo-filter-a'>
              <label>
                pending
                <input name='done' value='false' type='radio' />
              </label>

              <label>
                done
                <input name='done' value='true' type='radio' />
              </label>

              <label>
                todo
                <input name='task' type='text' autoComplete='off' />
              </label>
            </div>

            <label className='todo-filter-b'>
              categories
              <div>
                {category.map(e => (
                  <label key={e.id} style={{backgroundColor: '#' + e.color}}>
                    <span>{e.name}</span>
                    <input
                      name='categories'
                      defaultValue={e.id}
                      type='checkbox'
                    />
                  </label>
                ))}
              </div>
            </label>

            <div className='todo-filter-c'>
              <label>
                due date from
                <input
                  name='due_from'
                  type='datetime-local'
                  autoComplete='off'
                />
              </label>

              <label>
                due date till
                <input
                  name='due_to'
                  type='datetime-local'
                  autoComplete='off'
                />
              </label>
            </div>
          </div>

          <div>
            <button type='reset'>reset</button>
            <button type='submit'>search</button>
          </div>
        </fieldset>
      </Form>

      <Outlet/>
    </div>
  )
})

export {
  action,
  loader,
  Z as default
}
