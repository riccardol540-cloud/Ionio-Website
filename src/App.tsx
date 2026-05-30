import { BrowserRouter, HashRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPage'
import { CartProvider } from './context/CartContext'
import CartDrawer from './components/cart/CartDrawer'

export default function App() {
  const Router = window.location.protocol === 'file:' ? HashRouter : BrowserRouter

  return (
    <Router>
      <CartProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product" element={<ProductPage />} />
        </Routes>
        <CartDrawer />
      </CartProvider>
    </Router>
  )
}
