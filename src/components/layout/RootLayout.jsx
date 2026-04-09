import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import Container from './Container.jsx'

function RootLayout() {
  const location = useLocation()
  const isHomePage = location.pathname === '/'

  return (
    <Container>
      {isHomePage ? null : <Navbar />}
      <main className="p-3.5">
        <Outlet />
      </main>
      <Footer />
    </Container>
  )
}

export default RootLayout
