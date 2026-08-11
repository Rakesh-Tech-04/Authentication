import { User } from "./auth-model.js"
import { ExpressError } from "./ExpressError.js"
import bcrypt from 'bcrypt'
import { generateToken } from './jwt.js'
import { Refreshtoken } from "./refreshtoken-model.js"
import jwt from 'jsonwebtoken'
import crypto from 'crypto'
import { googlePayload } from "./google-auth-client.js"


export const googleAuth = async (req, res) => {
    let { token } = req.body
    let userdata = await googlePayload(token)
    let email = userdata.email
    let user = await User.findOne({ email })
    if (!user) {
        user = await User.create({ email })
    }
    const payload = {
        id: user._id
    }
    let newAccesstoken = generateToken(payload, '5m')
    let newRefreshtoken = generateToken(payload, '1d')

    let refreshtokenHash = crypto.createHash('sha256').update(newRefreshtoken).digest('hex')

    await Refreshtoken.create({ userId: user._id, refreshtokenHash })
    isValidSetting(req, res)
    res.cookie('authCookie', newRefreshtoken, {
        httpOnly: true,
        secure: true,
        sameSite: 'strict'
    })
    res.status(201).json({ success: true, accesstoken: newAccesstoken })
}

export const signup = async (req, res) => {
    let { email, password } = req.body
    if (!email || !password) throw new ExpressError(400, 'Fields are required')
    let user = await User.findOne({ email })
    if (user) throw new ExpressError(400, 'User already exists')
    password = crypto.createHash('sha256').update(password).digest("hex")
    user = await User.create({ email, password })
    const payload = {
        id: user._id
    }
    let newAccesstoken = generateToken(payload, '5m')
    let newRefreshtoken = generateToken(payload, '1d')

    let refreshtokenHash = crypto.createHash('sha256').update(newRefreshtoken).digest('hex')

    await Refreshtoken.create({ userId: user._id, refreshtokenHash })
    isValidSetting(req, res)
    res.cookie('authCookie', newRefreshtoken, {
        httpOnly: true,
        secure: true,
        sameSite: 'strict'
    })
    res.status(201).json({ success: true, accesstoken: newAccesstoken })
}

export const login = async (req, res) => {
    let { email, password } = req.body
    if (!email || !password) throw new ExpressError(400, 'Fields are required')
    let user = await User.findOne({ email })
    if (!user) throw new ExpressError(400, "User not found")
    password = crypto.createHash('sha256').update(password).digest("hex")
    if (user.password !== password) throw new ExpressError(400, 'Password was wrong')
    const payload = {
        id: user._id
    }
    let newAccesstoken = generateToken(payload, '5m')
    let newRefreshtoken = generateToken(payload, '1d')
    let refreshtokenHash = crypto.createHash('sha256').update(newRefreshtoken).digest('hex')

    await Refreshtoken.create({ userId: user._id, refreshtokenHash })
    isValidSetting(req, res)
    res.cookie('authCookie', newRefreshtoken, {
        httpOnly: true,
        secure: true,
        sameSite: 'strict'
    })
    res.status(201).json({ success: true, accesstoken: newAccesstoken })
}

export const logout = async (req, res) => {
    isValidSetting(req, res)
    res.clearCookie('authCookie', {
        httpOnly: true,
        secure: true,
        sameSite: 'strict'
    })
    res.status(200).json({ success: true, message: "Logout from this device" })
}

export const logoutAll = async (req, res) => {
    let token = req.cookies.authCookie
    if (!token) throw new ExpressError(401, 'Token didnt found')
    try {
        let decode = jwt.verify(token, process.env.JWT_SECURE_KEY)
        await Refreshtoken.updateMany({ userId: decode.id, isValid: true }, { isValid: false })
        res.clearCookie('authCookie', {
            httpOnly: true,
            secure: true,
            sameSite: 'strict'
        })
        res.status(200).json({ success: true, message: "Logout from all other device" })
    } catch {
        throw new ExpressError(401, 'Invalid token')
    }
}

export const refreshToken = async (req, res) => {
    let token = req.cookies.authCookie
    if (!token) throw new ExpressError(401, 'token is not found')
    try {
        let decode = jwt.verify(token, process.env.JWT_SECURE_KEY)
        let refreshtokenHash = crypto.createHash('sha256').update(token).digest('hex')
        let refreshtoken = await Refreshtoken.findOne({ refreshtokenHash, isValid: true })
        if (!refreshtoken) throw new ExpressError(401, 'This token can not be use')
        const payload = {
            id: decode.id
        }
        let newAccesstoken = generateToken(payload, '10s')
        let newRefreshtoken = generateToken(payload, '1d')

        refreshtokenHash = crypto.createHash('sha256').update(newRefreshtoken).digest('hex')

        refreshtoken.refreshtokenHash = refreshtokenHash
        await refreshtoken.save()

        res.cookie('authCookie', newRefreshtoken, {
            httpOnly: true,
            secure: true,
            sameSite: 'strict'
        })
        res.status(200).json({ success: true, accesstoken: newAccesstoken })

    } catch {
        throw new ExpressError(401, "Invalid token")
    }
}

const isValidSetting = async (req, res) => {
    let token = req.cookies.authCookie
    if (!token) return
    try {
        let refreshtokenHash = crypto.createHash('sha256').update(token).digest('hex')
        let refreshtoken = await Refreshtoken.findOne({ refreshtokenHash })
        if (refreshtoken) {
            refreshtoken.isValid = false
            await refreshtoken.save()
        }
        return
    } catch {
        return
    }
}

export const random = async (req, res) => {
    let Authorization = req.headers.authorization
    if (!Authorization) throw new ExpressError(403, "token doesn't exist")
    let token = Authorization.split(" ")[1]
    try {
        let decode = jwt.verify(token, process.env.JWT_SECURE_KEY)
        req.user = decode
        res.status(200).json("You called random")
    } catch {
        throw new ExpressError(403, "token expired")
    }
}