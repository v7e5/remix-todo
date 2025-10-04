import {post} from '~/util/util.server'

const loader = () =>
  new Response(null, {
    status: 302,
    headers: {location: '/'}
  })

const action = ({request}) => post(request, 'logout')

export {
  loader,
  action
}
