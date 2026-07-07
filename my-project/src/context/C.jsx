import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { adduser, deleteuser } from '../redux/store';
import HOC from '../HOC';
import { AddUsers } from '../redux/toolkitStore';

function C() {
    console.log(AddUsers)
    let dispatch = useDispatch()
    let data = useSelector((state) => { return state.user });
    console.log(data)
    let submitHandler = (e) => {
        e.preventDefault();
        let newuser = {};
        for (let i of e.target) {
            if (i.type == "text") {
                console.log(i.name, i.value)
                newuser[i.name] = i.value
            }
        }
        // dispatch({ type: "ADDUSER", payload: newuser })
        dispatch(AddUsers(newuser))//the adduser is our action creator function
    }
    return (
        <div>
            <h1>Hello Contact component</h1>
            <form onSubmit={submitHandler}>
                <input type="text" name="username" placeholder='username' />
                <input type="text" name="email" placeholder='email' />
                <input type="text" name="password" placeholder='password' />
                <button>submit</button>
            </form>

        </div>
    )
}
export default HOC(C)