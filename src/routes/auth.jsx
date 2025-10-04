import {is_auth} from '~/util/util.server'

const loader = ({request}) => {
  if (is_auth(request)) {
    return null
  }

  const u = new URL(request.url)
  return new Response(null, {
    status: 302,
    headers: {
      location: '/login?' + new URLSearchParams({rd: u.pathname + u.search})
    }
  })
}

export {
  loader
}
