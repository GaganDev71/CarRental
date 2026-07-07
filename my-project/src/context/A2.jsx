import { userContext } from '../context/UserContextProvider'
import React, { Component, memo } from 'react'

class A2 extends Component {
  render() {
    console.log("A2 render")
    return (
      <div className='border p-3 m-2 '>
        <h1>A2</h1>
        <userContext.Consumer>
          {
            (result) => {
              return (
                <>
                  <p>name:{result.name}</p>
                  <p>age:{result.age}</p>
                  <button onClick={() => {
                    result.setname("newname form A2")
                  }}>change</button>
                </>
              )
            }
          }
        </userContext.Consumer>
      </div>
    )
  }
}
export default memo(A2)