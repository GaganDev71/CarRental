import React, { memo, useMemo, useState } from 'react'

function MemoHook() {
    let [price, setPrice] = useState(0);
    let [count, setcount] = useState(0)
    let calculation = () => {
        let newprice = price
        for (let i = 0; i <= 8; i++) {
            newprice++
        }
        return newprice
    }
    let calculatedPrice = useMemo(calculation, [price])
    console.log("memo hook render")
    // usememo returns the cahche value everytime ,until its dependency update
    return (
        <div>
            <p>Price : {price} </p>
            <button onClick={() => { setPrice(price + 100) }}>Inc</button>
            <p>count : {count} </p>
            <button onClick={() => { setcount(count + 1) }}>Inc</button>
            <p>New calculated price :{calculatedPrice} </p>
        </div>
    )
}
export default memo(MemoHook)