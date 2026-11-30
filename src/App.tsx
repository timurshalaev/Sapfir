import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Services from './pages/Services'
import CalculatorPage from './pages/CalculatorPage'
import Requirements from './pages/Requirements'
import Order from './pages/Order'
import Status from './pages/Status'
import MyOrders from './pages/MyOrders'
import Admin from './pages/Admin'
import Portfolio from './pages/Portfolio'
import Reviews from './pages/Reviews'
import Login from './pages/Login'
import Register from './pages/Register'
export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/calculator" element={<CalculatorPage />} />
            <Route path="/requirements" element={<Requirements />} />
            <Route path="/order" element={<Order />} />
            <Route path="/status" element={<Status />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/my-orders" element={<MyOrders />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/reviews" element={<Reviews />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  
)
}
