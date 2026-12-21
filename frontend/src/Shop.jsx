import { useState } from 'react'
import { api, money } from './api'
import { useList } from './useList'

export default function Shop({ cart, setCart }) {
  const products = useList('products')
  const users = useList('users')
  const [query, setQuery] = useState('')
  const [userId, setUserId] = useState('')
  const [method, setMethod] = useState('CARD')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  const shown = products.rows.filter(p => `${p.name} ${p.description}`.toLowerCase().includes(query.toLowerCase()))
  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0)
  const setQty = (p, quantity) => setCart(c => {
    const q = Math.min(quantity, p.stockQuantity)
    if (q <= 0) return c.filter(i => i.id !== p.id)
    return c.some(i => i.id === p.id) ? c.map(i => i.id === p.id ? { ...i, quantity: q } : i) : [...c, { ...p, quantity: q }]
  })

  // One order, payment and notification per cart line, matching the backend's data model
  async function checkout() {
    setBusy(true); setMessage('')
    const uid = Number(userId)
    try {
      for (const item of cart) {
        const product = await api.get('products', item.id)
        if (product.stockQuantity < item.quantity) throw new Error(`Only ${product.stockQuantity} of ${product.name} left.`)
        const amount = product.price * item.quantity
        const order = await api.create('orders', { userId: uid, productId: item.id, quantity: item.quantity, totalPrice: amount, status: 'PLACED' })
        // Drop the line as soon as its order exists so a retry cannot order it twice
        setCart(c => c.filter(i => i.id !== item.id))
        try {
          await api.create('payments', { orderId: order.id, amount, paymentMethod: method, status: 'PENDING' })
          await api.update('products', item.id, { ...product, stockQuantity: product.stockQuantity - item.quantity })
          await api.create('notifications', { userId: uid, message: `Order #${order.id} for ${product.name} was placed.`, type: 'ORDER', status: 'UNREAD' })
        } catch (e) {
          throw new Error(`Order #${order.id} was created, but a later step failed. ${e.message}`)
        }
      }
      setMessage('Order placed. Payment is recorded as pending.')
    } catch (e) { setMessage(e.message) }
    setBusy(false); products.reload()
  }

  return (
    <div className="shop">
      <section>
        <div className="bar">
          <h1>The collection</h1>
          <input aria-label="Search products" placeholder="Search products" value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        {products.error && <p className="notice" role="alert">{products.error}</p>}
        {products.loading ? <p>Loading products…</p> : !shown.length && !products.error &&
          <p>No products found. Add one under Manage, then Products.</p>}
        <div className="grid">
          {shown.map(p => (
            <article key={p.id}>
              <div className={`plate tone${p.id % 3}`} aria-hidden="true">{p.name?.[0]}</div>
              <h2>{p.name}</h2>
              <p>{p.description}</p>
              <div className="row">
                <strong>{money(p.price)}</strong>
                <button disabled={busy || p.stockQuantity < 1} onClick={() => setQty(p, (cart.find(i => i.id === p.id)?.quantity || 0) + 1)}>
                  {p.stockQuantity < 1 ? 'Sold out' : 'Add to bag'}
                </button>
              </div>
              <small>{p.stockQuantity} in stock</small>
            </article>
          ))}
        </div>
      </section>
      <aside>
        <h2>Your bag</h2>
        {!cart.length && <p>Your bag is empty.</p>}
        {cart.map(i => (
          <div className="row line" key={i.id}>
            <span>{i.name}<br /><small>{money(i.price * i.quantity)}</small></span>
            <span className="qty">
              <button aria-label={`One less ${i.name}`} disabled={busy} onClick={() => setQty(i, i.quantity - 1)}>−</button>
              {i.quantity}
              <button aria-label={`One more ${i.name}`} disabled={busy} onClick={() => setQty(i, i.quantity + 1)}>+</button>
            </span>
          </div>
        ))}
        <div className="row"><span>Total</span><strong>{money(total)}</strong></div>
        <label>Customer
          <select value={userId} onChange={e => setUserId(e.target.value)}>
            <option value="">Choose a customer</option>
            {users.rows.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
          </select>
        </label>
        <label>Payment method
          <select value={method} onChange={e => setMethod(e.target.value)}>
            <option value="CARD">Card</option><option value="CASH">Cash on delivery</option><option value="BANK">Bank transfer</option>
          </select>
        </label>
        <button className="wide" disabled={busy || !cart.length || !userId} onClick={checkout}>{busy ? 'Placing order…' : 'Place order'}</button>
        {users.error && <p className="notice">{users.error}</p>}
        {message && <p className="notice" role="status">{message}</p>}
      </aside>
    </div>
  )
}
