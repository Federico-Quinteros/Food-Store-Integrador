import { PRODUCTS, getCategories } from "../../../data/data";
import { type Product } from "../../../types/product";
import { addToCart } from "../../../utils/cart";
import { getCart } from "../../../utils/cart";
import "../../../style.css";

const productsContainer = document.querySelector("#products") as HTMLDivElement;

const categoriesContainer = document.querySelector("#categories") as HTMLDivElement;

const searchInput = document.querySelector("#search") as HTMLInputElement;

const cartCount = document.querySelector("#cart-count") as HTMLSpanElement;

let filteredProducts: Product[] = PRODUCTS;

/* CONTADOR CARRITO*/

function updateCartCount(): void {

  const cart = getCart();

  const totalItems =
    cart.reduce((acc, item) =>
      acc + item.quantity, 0);

  cartCount.textContent =
    totalItems.toString();

}

/* RENDER PRODUCTOS */ 

function renderProducts(products: Product[]): void {

  productsContainer.innerHTML = "";

  if (products.length === 0) {

    productsContainer.innerHTML = `
      <p class="empty-message">
        No se encontraron productos
      </p>
    `;

    return;
  }

  products.forEach(product => {

    productsContainer.innerHTML += `
      <div class="card">

        <img src="${product.image}" alt="${product.name}">

        <div class="card-content">

          <h3>${product.name}</h3>

          <p class="price">
            $${product.price}
          </p>

          <button data-id="${product.id}">
            Agregar al carrito
          </button>

        </div>

      </div>
    `;
  });

  addButtonsEvents(products);
}

/* BOTONES AGREGAR*/

function addButtonsEvents(products: Product[]): void {

  const buttons = document.querySelectorAll("button[data-id]");

  buttons.forEach(button => {

    button.addEventListener("click", () => {

      const id = Number(button.getAttribute("data-id"));

      const product = products.find(product => product.id === id);

      if (product) {

        addToCart(product);

        updateCartCount();

        alert("Producto agregado al carrito");

      }

    });

  });

}

/* RENDER CATEGORÍAS */

function renderCategories(): void {

  const categories = getCategories();

  categories.forEach(category => {

    categoriesContainer.innerHTML += `
      <button data-category="${category}">
        ${category}
      </button>
    `;
  });

  addCategoryEvents();
}

/* EVENTOS CATEGORÍAS */

function addCategoryEvents(): void {

  const categoryButtons = document.querySelectorAll("[data-category]");

  categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

      const category =
        button.getAttribute("data-category");

      if (category === "all") {

        filteredProducts = PRODUCTS;

      } else {

        filteredProducts = PRODUCTS.filter(product =>
          product.category === category
        );

      }

      renderProducts(filteredProducts);

    });

  });

}

/* BÚSQUEDA */

searchInput.addEventListener("input", () => {

  const value = searchInput.value.toLowerCase();

  const searchedProducts = filteredProducts.filter(product =>

    product.name
      .toLowerCase()
      .includes(value)

  );

  renderProducts(searchedProducts);

});

/* INIT */

renderCategories();

renderProducts(PRODUCTS);
updateCartCount();