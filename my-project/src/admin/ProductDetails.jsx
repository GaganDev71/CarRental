import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { userContext } from '../context/UserContextProvider';

export default function ProductDetails() {
    let { name, id } = useParams();
    let { data } = useContext(userContext)
    console.log(name, id)
    let currentuser = data.find((v, i) => { return v.name == name })
    return (
        <div>
            <p>Product Detail page </p>
            <p>This is {currentuser.name} </p>
            <p>Age {currentuser.age} </p>
            <p>Address  {currentuser.address} </p>
            <p>Phone Number {currentuser.phone} </p>
        </div>
    )
}
