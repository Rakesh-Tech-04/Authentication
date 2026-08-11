import { Outlet } from "react-router-dom"
import { UserContextProvider } from "./AuthContext"
import { GoogleOAuthProvider } from '@react-oauth/google'

function App() {
  return (
    <GoogleOAuthProvider clientId="856785966649-1illq8blscsoens5up9buubffe5guobh.apps.googleusercontent.com">
      <UserContextProvider>
        <Outlet />
      </UserContextProvider>
    </GoogleOAuthProvider>
  )
}

export default App
