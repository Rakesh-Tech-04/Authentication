import jwt from 'jsonwebtoken'

export const generateToken = (payload,expiry) => {
    return jwt.sign(payload, process.env.JWT_SECURE_KEY, { expiresIn: expiry })
}