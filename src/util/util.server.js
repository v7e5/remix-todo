const headers = new Headers({
  'content-type': 'application/json'
})

const post = (request, path, body) => {
  headers.set('cookie', request.headers.get('cookie'))
  return fetch(
    new Request(process.env.API_BASE + path, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(body)
    })
  )
}

const _post = async (...a) => (await post(...a)).json()

const get = (request, path, body) =>
  fetch(
    process.env.API_BASE +
      path +
      (body === undefined ? '' : '?' + new URLSearchParams(body).toString()),
    {
      method: 'GET',
      headers: {
        cookie: request.headers.get('cookie')
      }
    }
  )

const _get = async (...a) => (await get(...a)).json()

const is_auth = request =>
  !!request.headers
    .get('cookie')
    ?.split(';')
    .map(e => e.trim().split('='))
    .some(e => e[0] === '_id')

export {
  get,
  post,
  is_auth,
  _post,
  _get
}
