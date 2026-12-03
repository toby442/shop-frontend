import { calcTotal } from "../utils/cart";
import type { Product } from "../types";
import "./Cart.css";

function Cart({
  items,
  onRemove,
}: {
  items: Product[];
  onRemove: (index: number) => void;
}) {
  const total = calcTotal(items);

  return (
    <div className="cart-panel">
      <h2>购物车</h2>

      {items.length === 0 ? (
        <p className="empty">还没有商品</p>
      ) : (
        <>
          <ul>
            {items.map((item, index) => (
              <li key={index}>
                <span>{item.title}</span>
                <span className="right">
                  ${item.price}
                  <button className="remove" onClick={() => onRemove(index)}>
                    删除
                  </button>
                </span>
              </li>
            ))}
          </ul>
          <p className="total">合计:${total.toFixed(2)}</p>
        </>
      )}
    </div>
  );
}

export default Cart;
