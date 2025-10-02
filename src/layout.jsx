import '~/css/base.css'
import {memo} from 'react'
import {Outlet} from 'react-router'
import Nav from '~/nav'
import Top from '~/top'

const Z = memo(() => {
  return (
    <>
      <Top/>
      <main>
        <Nav/>
        <Outlet/>
      </main>
    </>
  )
})

export {
  Z as default
}
