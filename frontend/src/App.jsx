import { useState } from 'react'
import './App.css'
import Products from './pages/Products'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import PaymentSuccess from './pages/PaymentSuccess'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/payment-success" element={<PaymentSuccess/>} />
      </Routes>
    </Router>
  )
}

export default App
