import { useState } from "react"
import { FaRegEye } from "react-icons/fa6";
import { FaRegEyeSlash } from "react-icons/fa6";
import { api } from './axios'
import { useNavigate } from 'react-router-dom'
import { setAccesstoken } from "./token";
import { GoogleLogin } from '@react-oauth/google'

export const Auth = () => {
    let navigate = useNavigate()
    let [input, setInput] = useState({ email: '', password: "" })

    let [isShowPassword, setShowPassword] = useState(false)

    let [auth, setAuth] = useState("Login")

    const handleSubmit = async () => {
        let url = auth == "Login" ? 'login' : 'signup'
        await api.post(url, input)
            .then(({ data }) => {
                console.log(data)
                navigate('/')
                setAccesstoken(data.accesstoken)
            })
            .catch((err) => {
                console.log(err)
                if (err.response) {
                    console.log(err.response)
                }
            })
        // setInput({ email: '', password: "" })
    }

    const handleGoogleAuth = async (credentialResponse) => {
        let token = credentialResponse.credential
        await api.post('google-auth', { token })
            .then(({ data }) => {
                console.log("data", data)
                setAccesstoken(data.accesstoken)
                navigate('/')
            })
            .catch((err) => {
                console.log(err)
                if (err.response) {
                    console.log(err.response)
                }
            })
    }
    return (
        <div className="flex justify-center items-center h-screen flex-col gap-4 ">
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                <legend className="fieldset-legend">{auth}</legend>

                <label className="label">Email</label>
                <input type="email" value={input.email} onChange={(e) => { setInput((prev) => ({ ...prev, email: e.target.value })) }} className="input" placeholder="Email" />
                <div className="relative">
                    <label className="label">Password</label>
                    <input type={isShowPassword ? 'text' : 'password'} value={input.password} onChange={(e) => { setInput((prev) => ({ ...prev, password: e.target.value })) }} className="input" placeholder="Password" />

                    {isShowPassword ? <FaRegEyeSlash onClick={() => { setShowPassword(false) }} className="absolute top-8 right-2 cursor-pointer" /> : <FaRegEye onClick={() => { setShowPassword(true) }} className="absolute top-8 right-2 cursor-pointer" />}


                </div>

                <button onClick={handleSubmit} className="btn btn-neutral mt-4">{auth}</button>
                {auth === 'Login' ? <p className="text-end mr-3 mt-2">If you dont have any account <span onClick={() => { setAuth("Sign up") }} className="cursor-pointer text-blue-500 underline underline-offset-2">Sign up</span></p>
                    : <p className="text-end mr-3 mt-2">If you have any account <span onClick={() => { setAuth("Login") }} className="cursor-pointer text-blue-500 underline underline-offset-2">Login</span></p>}


            </fieldset>
            <GoogleLogin
                onSuccess={(credentialResponse) => {
                    handleGoogleAuth(credentialResponse)
                }}
                onError={() => console.log("Failed")}
            />
        </div>
    )
}
