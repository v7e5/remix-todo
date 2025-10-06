import {memo} from 'react'
import {Form, Link, useMatches} from 'react-router'

const o = {
  id: 2,
  task: '[Feature request] Option to play next only in playlists',
  done: 0,
  due_unix_timestamp: 1808691292,
  categories:
    '[{"id":11,"name":"type:client-side","color":"fef2c0"},{"id":28,"name":"feature-request","color":"1d76db"},{"id":57,"name":"module:playlists","color":"7f00fe"},{"id":66,"name":"module:account","color":"7f00fe"}]'
}

const dtf = new Intl.DateTimeFormat('en-US', {
  timeStyle: 'short',
  dateStyle: 'medium'
})

const Z = memo(() => {
  const {
    data: todos,
    cursor_init,
    cursor_prev,
    cursor_next
  } = useMatches().at(-2).data

  return (
    <table className='todocnt_d'>
      <caption>
        <Form method='GET'>
          <input
            type='hidden'
            name='cursor_init'
            value={cursor_init ?? ''}
          />
          <button type='submit' name='cursor_next' value={''}>
            ^&nbsp;start
          </button>
          <button
            type='submit'
            name='cursor_prev'
            disabled={cursor_prev === null}
            value={cursor_prev ?? ''}>
            &lt;&nbsp;prev
          </button>
          <button
            type='submit'
            name='cursor_next'
            disabled={cursor_next === null}
            value={cursor_next}>
            next&nbsp;&gt;
          </button>
        </Form>
      </caption>
      <thead>
        <tr>
          <th>todo</th>
          <th>due</th>
        </tr>
      </thead>
      <tbody>
        {todos.length === 0 && (
          <tr>
            <td colSpan={2}>no results</td>
          </tr>
        )}

        {todos.map(e => (
          <tr key={e.id}>
            <td data-title='todo' className='todo'>
              <div>
                {e.id % 2 === 1 && <span className='dunstat'>DONE</span>}
                <p>{e.id % 2 === 1 ? e.task.repeat(3) : e.task}</p>
                <div className='todo-cats'>
                  {JSON.parse(e.categories).map(e => (
                    <span style={{borderColor: '#' + e.color}} key={e.id}>
                      {e.name}
                    </span>
                  ))}
                </div>
              </div>
            </td>
            <td data-title='due' className='todo-due'>
              <div>{dtf.format(new Date(e.due_unix_timestamp * 1000))}</div>
              <Link to={'./edit/' + e.id} title='edit'>
                &#x1f589;&nbsp;edit
              </Link>
              <Link to={'./del/' + e.id} title='delete'>
                &#x1f5d1;&nbsp;delete
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
})

export {
  Z as default
}
