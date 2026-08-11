import { useContext, createContext, useState, useEffect } from 'react'
import { api } from './axios'
import { setAccesstoken } from './token'
let UserContext = createContext()

export const UserContextProvider = ({ children }) => {
    let [auth, setAuth] = useState(null)
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetch() {
            await api.get("refreshToken")
                .then(({ data }) => {
                    setAuth(data.accesstoken)
                    setAccesstoken(data.accesstoken)
                })
                .catch((err) => {
                    console.log(err)
                    if (err.response) {
                        console.log(err.response)
                        console.log(err.response.data)
                    }

                })
                .finally(() => {
                    setLoading(false);
                });
        }
        fetch()


    }, [])
    if (loading) {
        return null; // or loading spinner
    }

    return (
        < UserContext.Provider value={{ auth, setAuth }} >
            {children}
        </ UserContext.Provider>
    )
}

export const useAuth = () => {
    return useContext(UserContext)
}

