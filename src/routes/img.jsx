import {memo} from 'react'
import {useLoaderData} from 'react-router'

const loader = async ({request}) => ({API_BASE: process.env.API_BASE})

const Z = memo(() => {
  const {API_BASE} = useLoaderData()

  return <img src={API_BASE + 'img'} decoding='async' />
})

export {
  loader,
  Z as default
}
