import { createBrowserRouter, Navigate } from 'react-router-dom'
import ProtectedRoute from '../components/layout/ProtectedRoute.jsx'
import RootLayout from '../components/layout/RootLayout.jsx'
import Home from '../pages/Home.jsx'
import Products from '../pages/Products.jsx'
import About from '../pages/About.jsx'
import Contact from '../pages/Contact.jsx'
import Login from '../pages/Login.jsx'
import Register from '../pages/Register.jsx'

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <RootLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Home /> },
      { path: 'products', element: <Products /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
])

export default router