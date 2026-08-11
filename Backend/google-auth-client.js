import { OAuth2Client } from 'google-auth-library'

let client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)

export const googlePayload = async (token) => {
    let ticket = await client.verifyIdToken({
        idToken: token,
        audience: process.env.GOOGLE_CLIENT_ID
    })

    let payload = ticket.getPayload()
    return {
        email: payload.email,
        name: payload.name,
        picture: payload.picture
    }
}