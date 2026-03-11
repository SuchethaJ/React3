import { useReducer } from 'react'

const sampleProducts = [
  { id: 1, name: 'Notebook', price: 120 },
  { id: 2, name: 'Headphones', price: 250 },
]

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.find((item) => item.id === action.item.id)

      if (existingItem) {
        return state.map((item) =>
          item.id === action.item.id ? { ...item, qty: item.qty + 1 } : item,
        )
      }

      return [...state, { ...action.item, qty: 1 }]
    }
    case 'REMOVE_ITEM':
      return state.filter((item) => item.id !== action.id)
    case 'INCREMENT_QTY':
      return state.map((item) =>
        item.id === action.id ? { ...item, qty: item.qty + 1 } : item,
      )
    case 'CLEAR_CART':
      return []
    default:
      return state
  }
}

function ShoppingCartReducer() {
  const [cart, dispatch] = useReducer(reducer, [])
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <section className="demo-card">
      <h2>3. Shopping Cart using useReducer</h2>
      <p>Reducer actions: <code>ADD_ITEM</code>, <code>REMOVE_ITEM</code>, <code>INCREMENT_QTY</code>, <code>CLEAR_CART</code>.</p>

      <div className="product-grid">
        {sampleProducts.map((product) => (
          <button
            key={product.id}
            className="ghost-button"
            onClick={() => dispatch({ type: 'ADD_ITEM', item: product })}
          >
            Add {product.name}
          </button>
        ))}
      </div>

      <div className="demo-stack">
        {cart.length === 0 ? (
          <p className="muted-text">Cart is empty.</p>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="list-row">
              <span>
                {item.name} x {item.qty}
              </span>
              <div className="action-row">
                <button onClick={() => dispatch({ type: 'INCREMENT_QTY', id: item.id })}>
                  +
                </button>
                <button onClick={() => dispatch({ type: 'REMOVE_ITEM', id: item.id })}>
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <p className="metric-caption">Total: Rs. {total}</p>
      <button onClick={() => dispatch({ type: 'CLEAR_CART' })}>Clear Cart</button>
    </section>
  )
}

export default ShoppingCartReducer
