import {memo} from 'react'
import {useLoaderData} from 'react-router'

const loader = async ({request}) => ({API_BASE: process.env.API_BASE})

const Z = memo(() => {
  const {API_BASE} = useLoaderData()

  return (
    <iframe
      style={{width: '100%', height: '100%', aspectRatio: '4/3'}}
      src={API_BASE + 'pdf#zoom=100'}
    />
  )
})

export {
  loader,
  Z as default
}
