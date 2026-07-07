import React, { createContext, useState } from 'react'
export let userContext = createContext(null);
export default function UserContextProvider({ children }) {
    let [name, setname] = useState("raj")
    let data = [
        { name: "Raj", age: 33, phone: 123123123, address: "indore" },
        { name: "Raj1", age: 33, phone: 123123123, address: "indore" },
        { name: "Raj2", age: 33, phone: 123123123, address: "indore" },
    ]
    return (
        <div className=''>
            <userContext.Provider value={{ name, setname, age: 99, data }}>
                {children}
            </userContext.Provider>
        </div>
    )
}
