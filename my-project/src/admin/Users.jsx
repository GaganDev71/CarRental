import React from 'react'
import { useSelector } from 'react-redux'

export default function Users() {
  let data = useSelector(state => state.userReducer);
  return (
    <div className='w-100 h-100  '>
      <h1 className='text-center '>Users </h1>
      <div className='d-flex gap-3 p-3 flex-wrap '>
        {
          data?.users?.map((v, i) => (
            <div className='border border-light w-25'>
              <p>name: {v.username}</p>
              <p>email: {v.email}</p>
              <button onClick={() => {
                // dispatch({type:"DELETEUSER",payload:v.email})
                dispatch(deleteuser(v.email))
              }}>delete</button>
            </div>
          ))
        }
      </div>
    </div>
  )
}
