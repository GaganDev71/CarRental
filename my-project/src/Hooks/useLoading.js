import React, { useEffect, useState } from 'react'

export default function useLoading(timer) {
    let [loading, setLoading] = useState(true);
    useEffect(() => {
        setTimeout(() => {
            setLoading(false)
        }, timer);
    }, [])
    return { loading, setLoading }
}
