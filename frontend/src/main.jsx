import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import Shop from './Shop'
import Manage, { label } from './Manage'
import './styles.css'

const PAGES = ['shop', 'products', 'users', 'orders', 'payments', 'notifications']

function App() {
  const [page, setPage] = useState('shop')
  const [cart, setCart] = useState([])
  return (
    <>
      <header>
        <span className="brand">Luxe Retail</span>
        <nav>{PAGES.map(p => (
          <button key={p} aria-current={page === p ? 'page' : undefined} onClick={() => setPage(p)}>{label(p)}</button>
        ))}</nav>
      </header>
      <main>{page === 'shop' ? <Shop cart={cart} setCart={setCart} /> : <Manage key={page} resource={page} />}</main>
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
