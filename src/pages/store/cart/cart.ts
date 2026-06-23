import { getCart, saveCart } from "../../../utils/cart";

const cartContainer =
  document.querySelector("#cart") as HTMLDivElement;

const totalElement =
  document.querySelector("#total") as HTMLHeadingElement;

/* RENDER CARRITO */

function renderCart(): void {

  const cart = getCart();

  cartContainer.innerHTML = "";

  if (cart.length === 0) {

    cartContainer.innerHTML = `
      <div class="empty-cart">
        El carrito está vacío
      </div>
    `;

    totalElement.textContent = "Total: $0";

    return;
  }

  let total = 0;

  cart.forEach(item => {

    const subtotal =
      item.price * item.quantity;

    total += subtotal;

    cartContainer.innerHTML += `

      <div class="cart-item">

        <img
          class="cart-image"
          src="${item.image}"
          alt="${item.name}"
        >

        <div class="cart-info">

          <h3>${item.name}</h3>

          <p class="cart-price">
            $${item.price}
          </p>

        </div>

        <div class="quantity-controls">

          <button
            class="quantity-btn decrease"
            data-id="${item.id}"
          >
            -
          </button>

          <span class="quantity">
            ${item.quantity}
          </span>

          <button
            class="quantity-btn increase"
            data-id="${item.id}"
          >
            +
          </button>

        </div>

        <div class="subtotal">
          $${subtotal}
        </div>

        <button
          class="delete-btn"
          data-delete="${item.id}"
        >
          ✕
        </button>

      </div>

    `;
  });

  totalElement.textContent =
    `Total: $${total}`;

  addEvents();
}

/* EVENTOS */

function addEvents(): void {

  const cart = getCart();

  /* ===== AUMENTAR ===== */

  const increaseButtons =
    document.querySelectorAll(".increase");

  increaseButtons.forEach(button => {

    button.addEventListener("click", () => {

      const id = Number(
        button.getAttribute("data-id")
      );

      const product =
        cart.find(item => item.id === id);

      if (product) {

        product.quantity++;

        saveCart(cart);

        renderCart();
      }

    });

  });

  /* ===== DISMINUIR ===== */

  const decreaseButtons =
    document.querySelectorAll(".decrease");

  decreaseButtons.forEach(button => {

    button.addEventListener("click", () => {

      const id = Number(
        button.getAttribute("data-id")
      );

      const product =
        cart.find(item => item.id === id);

      if (product) {

        product.quantity--;

        if (product.quantity <= 0) {

          const updatedCart =
            cart.filter(item => item.id !== id);

          saveCart(updatedCart);

        } else {

          saveCart(cart);

        }

        renderCart();

      }

    });

  });

  /* ELIMINAR  */

  const deleteButtons =
    document.querySelectorAll(".delete-btn");

  deleteButtons.forEach(button => {

    button.addEventListener("click", () => {

      const id = Number(
        button.getAttribute("data-delete")
      );

      const updatedCart =
        cart.filter(item => item.id !== id);

      saveCart(updatedCart);

      renderCart();

    });

  });

}


renderCart();