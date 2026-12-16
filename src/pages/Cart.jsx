import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { formatNaira } from '../lib/format.js';

export default function Cart() {
  const { items, setQuantity, remove, clear } = useCart();
  const navigate = useNavigate();
  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <div className="container page">
      <h1>Cart</h1>
      {items.length === 0 ? (
        <p className="muted">Your cart is empty. <Link to="/products">Browse the catalogue</Link>.</p>
      ) : (
        <>
          <table className="table">
            <thead><tr><th>Product</th><th>Price</th><th>Qty</th><th>Subtotal</th><th /></tr></thead>
            <tbody>
              {items.map((i) => (
                <tr key={i.product.id}>
                  <td>{i.product.name}</td>
                  <td>{formatNaira(i.product.price)}</td>
                  <td>
                    <input type="number" min="1" value={i.quantity}
                      onChange={(e) => setQuantity(i.product.id, Number(e.target.value))} />
                  </td>
                  <td>{formatNaira(i.product.price * i.quantity)}</td>
                  <td><button type="button" className="link-button" onClick={() => remove(i.product.id)}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="cart-footer">
            <strong>Total: {formatNaira(total)}</strong>
            <div className="hero-actions">
              <button type="button" className="btn btn-outline" onClick={clear}>Clear</button>
              <button type="button" className="btn" onClick={() => navigate('/checkout')}>Checkout</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
