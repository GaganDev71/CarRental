import React, { memo } from 'react'
import A2 from './A2'

 function A1() {
  console.log("A1 render")
  return (
    <div className='border p-3 m-2 '>
      <h1>A1</h1>
      <A2 />
    </div>
  )
}
export default memo(A1)