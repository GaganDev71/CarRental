import React, { memo, useState } from 'react'
 
function AddJob({ handleSubmit }) {
    const [form, setForm] = useState({
        title: "",
        body: "",
    });
    console.log(
        'addform'
    )
    return (
        <div>
            <input placeholder="Title" onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <input placeholder="body" onChange={(e) => setForm({ ...form, body: e.target.value })} />
            <button onClick={()=>{handleSubmit(form)}}>Add Job</button>
        </div>
    )
}
export default memo(AddJob);
