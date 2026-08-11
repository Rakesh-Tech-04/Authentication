import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import { Dashboard } from './Dashboard'
import { Auth } from './Auth'
import { New } from './new'

export const router = createBrowserRouter([{
    path: "/",
    element: <App />,
    children: [
        {
            index: true,
            element: <Dashboard />
        },
        {
            path: 'auth',
            element: <Auth />
        },
        {
            path: 'new',
            element: <New />
        }
    ]
}])