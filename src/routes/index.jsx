import {memo} from 'react'

const Z = memo(() => {
  return (
    <div style={{border: '3px dashed black', padding: '1em'}}>
      <h4>root _index</h4>
    </div>
  )
})

export {
  Z as default
}
