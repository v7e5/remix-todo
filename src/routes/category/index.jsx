import {memo} from 'react'
import {useMatches, Link} from 'react-router'

const Z = memo(() => {
  const data = useMatches().at(-2).data

  return (
    <table className='category_d'>
      <thead>
        <tr>
          <th>id</th>
          <th>name</th>
          <th>color</th>
          <th colSpan={2}></th>
        </tr>
      </thead>

      <tbody>
        {data.map((e, i) => (
          <tr key={i}>
            <th scope='row' data-title='id'>
              {e.id}
            </th>
            <td data-title='name'>{e.name}</td>
            <td data-title='color' style={{backgroundColor: '#' + e.color}}>
              <span>{e.color}</span>
            </td>

            <td data-title='edit'>
              <Link to={'./edit/' + e.id} title='edit'>
                &#x1f589;
              </Link>
            </td>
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
