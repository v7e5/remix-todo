import {memo} from 'react'
import {Form, Link, useLocation, useMatches} from 'react-router'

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
  } = useMatches().at(-2).data.todo

  const loc = useLocation()

  const usp = new URLSearchParams(loc.search)
  usp.delete('cursor_init')
  usp.delete('cursor_prev')
  usp.delete('cursor_next')

  usp.set('cursor_init', cursor_init)

  const u = loc.pathname + '?' + usp.toString()

  return (
    <table className='todocnt_d'>
      <caption>
        <div>
          {cursor_init !== null ? (
            <Link to={u}>^&nbsp;start</Link>
          ) : (
            <span>^&nbsp;start</span>
          )}
          {cursor_prev !== null ? (
            <Link to={u + '&cursor_prev=' + cursor_prev}>&lt;&nbsp;prev</Link>
          ) : (
            <span>&lt;&nbsp;prev</span>
          )}
          {cursor_next !== null ? (
            <Link to={u + '&cursor_next=' + cursor_next}>next&nbsp;&gt;</Link>
          ) : (
            <span>next&nbsp;&gt;</span>
          )}
        </div>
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
                {e.done === 1 && <span className='dunstat'>DONE</span>}
                <p>{e.task}</p>
                <div className='todo-cats'>
                  {e.categories !== null &&
                    JSON.parse(e.categories).map(e => (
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
