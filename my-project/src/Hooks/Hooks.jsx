import React, { memo, useCallback, useState } from 'react'
import Child from "./Child.jsx"
function Hooks() {
    let [count, setcount] = useState(0);
    let [price, setprice] = useState(0);
    let updatecount = useCallback(() => {
        setcount(count + 1)
    }, [count])
    console.log("hooks render")
    // useCallback hook  ,useCallback is a React Hook that lets you cache a function definition between re-renders.
    return (
        <div>
            <p>Count :{count}</p>
            <button onClick={() => { setcount(count + 1) }}>inc</button>
            <p>price :{price}</p>
            <button onClick={() => { setprice(price + 1) }}>inc</button>
            <div className="border p-3 m-3">
                <Child count={count} updatecount={updatecount} />
            </div>
        </div>
    )
}
export default  memo(Hooks)