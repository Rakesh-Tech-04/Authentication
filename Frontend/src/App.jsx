import { Outlet } from "react-router-dom"
import { UserContextProvider } from "./AuthContext"
import { GoogleOAuthProvider } from '@react-oauth/google'

function App() {
  return (
    <GoogleOAuthProvider clientId="client_id">
      <UserContextProvider>
        <Outlet />
      </UserContextProvider>
    </GoogleOAuthProvider>
  )
}

export default App
