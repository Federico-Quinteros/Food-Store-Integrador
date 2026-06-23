import { type Product } from "../types/product";

export const PRODUCTS: Product[] = [

  {
    id: 1,
    name: "Pizza Napolitana",
    price: 8500,
    category: "Pizzas",
    image: "/images/pizzanapolitana.jpg"
  },

  {
    id: 2,
    name: "Hamburguesa Doble con Cheddar y Bacon",
    price: 7200,
    category: "Hamburguesas",
    image: "/images/doblebaconcheese.webp"
  },

  {
    id: 3,
    name: "Fugazzeta",
    price: 9000,
    category: "Pizzas",
    image: "/images/fugazzeta.jpg"
  },

  {
    id: 4,
    name: "Hamburguesa Doble con Queso Roquefort y Bacon",
    price: 7800,
    category: "Hamburguesas",
    image: "/images/doblebaconroque.avif"
  },

  {
    id: 5,
    name: "Pizza 4 Quesos",
    price: 9500,
    category: "Pizzas",
    image: "/images/4quesos.jpg"
  },

  {
    id: 6,
    name: "Hamburguesa Doble con Barbacoa",
    price: 9100,
    category: "Hamburguesas",
    image: "/images/DoubleBaconBBQ.webp"
  },

  {
    id: 7,
    name: "Coca Cola",
    price: 2500,
    category: "Bebidas",
    image: "/images/cocacola.jpg"
  },

  {
    id: 8,
    name: "Agua Mineral",
    price: 1800,
    category: "Bebidas",
    image: "/images/aguamineral.webp"
  },

  {
    id: 9,
    name: "Helado",
    price: 4000,
    category: "Postres",
    image: "/images/helado.jpg"
  },

  {
    id: 10,
    name: "Cheesecake",
    price: 4800,
    category: "Postres",
    image: "/images/cheesecake.jpg"
  }

];

export function getCategories(): string[] {

  return [...new Set(PRODUCTS.map(product => product.category))];

}