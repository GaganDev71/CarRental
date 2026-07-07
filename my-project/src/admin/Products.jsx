import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { userContext } from '../context/UserContextProvider'

export default function Products() {

  let nav = useNavigate()
  let { data } = useContext(userContext)
  return (
    <div className='w-100 h-100 text-center    align-items-center'>
      <h1>Products </h1>
      <div className="d-flex p-3 gap-3 flex-wrap">
        {data.map((v, i) => (
          <div>
            <p> hello : {v.name}</p>
            <button onClick={() => { nav("/dashboard/products/" + v.name) }}>see full details</button>
          </div>
        ))}
      </div>
    </div>
  )
}
