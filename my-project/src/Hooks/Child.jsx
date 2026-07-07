import React, { memo } from 'react'

function Child({ count, updatecount }) {
    console.log("child render")
    return (
        <div>
            <h1>CHild Component, {count}</h1>
            <button onClick={updatecount}>updatecount</button>
        </div>
    )
}
export default memo(Child); //this memo method convert this component into memorize component , which is only be rerender if the prop is change otherwise it will not rerender 