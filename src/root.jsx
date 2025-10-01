import {memo} from 'react'
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  useRouteError
} from 'react-router'

const loader = ({request}) => null

const Layout = memo(({children}) => {
  return (
    <html lang='en'>
      <head>
        <meta charSet='utf-8' />
        <meta httpEquiv='X-UA-Compatible' content='IE=edge' />
        <meta
          name='viewport'
          content='width=device-width,initial-scale=1,shrink-to-fit=no,viewport-fit=cover'
        />
        <Meta/>
        <Links/>
      </head>
      <body>
        <div style={{border: '3px dashed black', padding: '1em'}}>
          <h1>root layout</h1>
          {children}
        </div>
        <Scripts/>
      </body>
    </html>
  )
})

const Z = memo(() => {
  return (
    <div style={{border: '3px dashed black', padding: '1em'}}>
      <h2>default z</h2>
      <Outlet/>
    </div>
  )
})

const ErrorBoundary = memo(() => {
  const error = useRouteError()

  return (
    <div
      style={{
        padding: '1em',
        display: 'flex',
        flexFlow: 'column nowrap',
        alignItems: 'flex-start'
      }}>
      <h1
        style={{
          fontSize: '1em',
          margin: '0px 0px 0px 0px',
          paddingBottom: '0px',
          textDecoration: 'underline solid red',
          textUnderlineOffset: '3px'
        }}>
        {isRouteErrorResponse(error) ? (
          <>
            <span
              style={{
                color: 'red',
                padding: '0 3px',
                marginRight: '3px'
              }}>
              {error.status}
            </span>
            {error.statusText}
          </>
        ) : (
          <>Application Error</>
        )}
      </h1>
      <pre
        style={{
          margin: '0px',
          fontSize: '1em',
          padding: '3px'
        }}>
        {error?.data ?? error?.stack}
      </pre>
    </div>
  )
})

const shouldRevalidate = ({formAction, actionStatus}) =>
  (formAction?.split('?')[0] === '/login' || formAction === '/logout') &&
  actionStatus === undefined

export {
  loader,
  Layout,
  shouldRevalidate,
  ErrorBoundary,
  Z as default
}
