import {memo} from 'react'
import {Link, useMatches} from 'react-router'

const Z = memo(() => {
  const data = useMatches().at(-2).data

  return (
    <table className='user_d'>
      <thead>
        <tr>
          <th>id</th>
          <th>username</th>
          <th></th>
        </tr>
      </thead>

      <tbody>
        {data.map((e, i) => (
          <tr key={i}>
            <th scope='row' data-title='id'>
              {e.id}
            </th>
            <td data-title='username'>{e.username}</td>

            <td data-title='delete'>
              <Link to={'./del/' + e.id} title='delete'>
                &#x1f5d1;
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
