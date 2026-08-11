import React, { useEffect } from 'react'
import { Navbar } from './Navbar'
import { api } from './axios'
import { NavLink } from 'react-router-dom'

export const Dashboard = () => {
    useEffect(() => {
        const fetch = async () => {
            await api.get('random')
                .then(({ data }) => {
                    console.log(data)
                })
                .catch((error) => {
                    console.log(error)
                    if (error.response) {
                        console.log(error.response)
                        console.log(error.response.data)
                    }
                })
        }
        fetch()
    }, [])
    return (
        <div>
            <Navbar />
            <NavLink to={'/new'}>new</NavLink>
        </div>
    )
}
