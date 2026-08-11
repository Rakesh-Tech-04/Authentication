let token = null
export const setAccesstoken = (accesstoken) => {
    token = accesstoken
}
export const getAccesstoken = () => {
    console.log(token)
    return token
}