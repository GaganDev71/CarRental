import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function Dashboard() {
    return (
        <div className='w-100 h-100 text-center d-flex '>
            <div style={{ width: "200px" }} className='bg-secondary p-3 d-flex flex-column gap-3'>
                <Link className='nav-link bg-info text-white p-2' to="/dashboard/">Dashboard</Link>
                <Link className='nav-link bg-info text-white p-2' to="/dashboard/users">Users</Link>
                <Link className='nav-link bg-info text-white p-2' to="/dashboard/products"> Products</Link>
            </div>
            <div className=' w-100 m-auto border p-3 h-100 bg-info'>
                <Outlet />
            </div>
        </div>
    )
}
