import Navbar from '../../components/Navbar/Navbar.jsx'
import Footer from '../../components/Footer/Footer.jsx'

// The shared page frame: Navbar on top, page content in the middle, Footer at the bottom.
function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="site-main">{children}</main>
      <Footer />
    </>
  )
}

export default MainLayout
