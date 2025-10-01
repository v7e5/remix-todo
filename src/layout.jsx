import {memo} from 'react'
import {Outlet} from 'react-router'

const Z = memo(() => {
  return (
    <div style={{border: '3px dashed black', padding: '1em'}}>
      <h3>page layout</h3>
      <Outlet/>
    </div>
  )
})

export {
  Z as default
}
