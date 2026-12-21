import { useState } from 'react'
import { api } from './api'
import { useList } from './useList'

// [field, label, input type], matching the Java entities
const SCHEMAS = {
  products: [['name','Name'],['description','Description'],['price','Price','number'],['stockQuantity','Stock','number']],
  users: [['name','Name'],['email','Email','email'],['phone','Phone','tel']],
  orders: [['userId','Customer ID','number'],['productId','Product ID','number'],['quantity','Quantity','number'],['totalPrice','Total','number'],['status','Status']],
  payments: [['orderId','Order ID','number'],['amount','Amount','number'],['paymentMethod','Method'],['status','Status']],
  notifications: [['userId','Customer ID','number'],['message','Message'],['type','Type'],['status','Status']],
}
export const label = r => r === 'users' ? 'Customers' : r[0].toUpperCase() + r.slice(1)

export default function Manage({ resource }) {
  const fields = SCHEMAS[resource]
  const { rows, loading, error, reload } = useList(resource)
  const [draft, setDraft] = useState(null)
  const [failure, setFailure] = useState('')

  const run = async action => {
    setFailure('')
    try { await action(); setDraft(null); await reload() } catch (e) { setFailure(e.message) }
  }
  const save = e => {
    e.preventDefault()
    const data = { ...draft }
    fields.forEach(([k,, t]) => { if (t === 'number') data[k] = Number(data[k]) })
    run(() => data.id ? api.update(resource, data.id, data) : api.create(resource, data))
  }

  return (
    <section>
      <div className="bar">
        <h1>{label(resource)}</h1>
        <button onClick={() => setDraft({})}>Add new</button>
      </div>
      {(error || failure) && <p className="notice" role="alert">{error || failure}</p>}
      {draft && (
        <form onSubmit={save}>
          {fields.map(([k, name, type = 'text']) => (
            <label key={k}>{name}
              <input required type={type} step="any" min={type === 'number' ? 0 : undefined}
                value={draft[k] ?? ''} onChange={e => setDraft({ ...draft, [k]: e.target.value })} />
            </label>
          ))}
          <button>Save</button>
          <button type="button" className="ghost" onClick={() => setDraft(null)}>Cancel</button>
        </form>
      )}
      {loading ? <p>Loading…</p> : !rows.length ? !error && <p>Nothing here yet. Use “Add new” to create the first record.</p> : (
        <div className="scroll"><table>
          <thead><tr><th>ID</th>{fields.map(f => <th key={f[0]}>{f[1]}</th>)}<th>Actions</th></tr></thead>
          <tbody>{rows.map(r => (
            <tr key={r.id}>
              <td>{r.id}</td>
              {fields.map(([k]) => <td key={k}>{r[k]}</td>)}
              <td>
                <button className="ghost" onClick={() => setDraft(r)}>Edit</button>
                <button className="ghost" onClick={() => confirm(`Delete record ${r.id}?`) && run(() => api.remove(resource, r.id))}>Delete</button>
              </td>
            </tr>
          ))}</tbody>
        </table></div>
      )}
    </section>
  )
}
