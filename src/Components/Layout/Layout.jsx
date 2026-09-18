import Navbar from './Navbar'
import Footer from './Footer'

/* eslint-disable react/prop-types */
const Layout = ({children}) => {
  return (
    <>
      <Navbar/>
      {children}
      <Footer/>
    </>
  )
}

export default Layout
