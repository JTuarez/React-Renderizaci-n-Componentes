import { useState } from "react";
import { pizzaCart } from "../data/pizzas";

export default function Cart() {
  const [cart, setCart] = useState(pizzaCart);

  const increase = (id) => {
    setCart((prev) =>
      prev.map((pizza) =>
        pizza.id === id ? { ...pizza, count: pizza.count + 1 } : pizza
      )
    );
  };

  const decrease = (id) => {
    setCart((prev) =>
      prev
        .map((pizza) =>
          pizza.id === id ? { ...pizza, count: pizza.count - 1 } : pizza
        )
        .filter((pizza) => pizza.count > 0)
    );
  };

  const total = cart.reduce((acc, pizza) => acc + pizza.price * pizza.count, 0);

  return (
    <div className="cart-wrapper">
      <h4 className="mb-4">Carrito de compras</h4>

      {cart.map((pizza) => (
        <div key={pizza.id} className="cart-item">
          <div className="cart-info">
            <img src={pizza.img} alt={pizza.name} />
            <span className="text-capitalize fw-semibold">{pizza.name}</span>
          </div>

          <div className="cart-actions">
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => decrease(pizza.id)}
            >
              -
            </button>

            <span>{pizza.count}</span>

            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => increase(pizza.id)}
            >
              +
            </button>
          </div>

          <span className="fw-semibold">
            ${(pizza.price * pizza.count).toLocaleString("es-CL")}
          </span>
        </div>
      ))}

      <hr />

      <div className="cart-total">
        <h5>Total: ${total.toLocaleString("es-CL")}</h5>
        <button className="btn btn-dark">Pagar</button>
      </div>
    </div>
  );
}
