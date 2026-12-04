import { useCallback, useState } from 'react'
import Navbar from './NAVBAR/Navbar.jsx'
import LoadingScreen from './Main_Section/LoadingScreen.jsx'
import FloatingContact from './Main_Section/FloatingContact.jsx'
import Footer from './Main_Section/Footer.jsx'
import HomePage from './HomePage.jsx'
import ProductDetail from './Main_Section/ProductDetail.jsx'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const completeLoading = useCallback(() => setIsLoading(false), [])
  const productPath = window.location.pathname.match(/^\/products\/([a-z0-9-]+)\/?$/i)
  const productSlug = productPath
    ? productPath[1]
    : new URLSearchParams(window.location.search).get('product')
  const isProductPage = productPath !== null || productSlug !== null

  return (
    <>
      {isLoading ? (
        <LoadingScreen onComplete={completeLoading} />
      ) : (
        <>
          <Navbar isProductPage={isProductPage} />
          <main id="home">
            {isProductPage ? <ProductDetail slug={productSlug} /> : <HomePage />}
          </main>
          <Footer isProductPage={isProductPage} />
          <FloatingContact />
        </>
      )}
    </>
  )
}

export default App