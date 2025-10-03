import {memo} from 'react'
import {Form, useLoaderData, useNavigation} from 'react-router'
import {delay, fdo} from '~/util'
import {post} from '~/util/util.server'

const loader = async ({request}) => delay(post(request, 'env'), 0)

const state = {
  idle: true,
  submitting: false,
  loading: false
}

const Z = memo(() => {
  const data = useLoaderData()
  const nav = useNavigation()

  return (
    <section style={{'--c': 0}}>
      <table>
        <caption>environment variables</caption>
        <thead>
          <tr>
            <th scope='col'>key</th>
            <th scope='col'>value</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(data).map((e, i) => (
            <tr key={i}>
              <th data-title='key'>{e[0]}</th>
              <th data-title='value'>{e[1]}</th>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
})

export {
  loader,
  Z as default
}
