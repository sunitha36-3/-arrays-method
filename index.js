const products = [
  { id: 1, name: "Laptop", price: 45000, stock: 5 },
  { id: 2, name: "Mouse", price: 500, stock: 10 },
  { id: 3, name: "Keyboard", price: 1500, stock: 8 },
  { id: 4, name: "Monitor", price: 12000, stock: 0 },
  { id: 5, name: "Headphones", price: 2000, stock: 6 }
];
const cart = [];
console.log(products[0]);

console.log(products[0].name);

console.log(products.length, "products");

let outOfStock = products.filter(p => p.stock === 0);

console.log("Out of stock:", outOfStock[0].name);
for (let p of products) {
    console.log(p.name + " - Rs." + p.price);
}
let names = products.map(p => p.name);

console.log(names);
let affordable = products.filter(p => p.price <= 2000);

for (let p of affordable) {
    console.log(p.name + " - Rs." + p.price);
}
function findProduct(id) {
    let product = products.find(p => p.id === id);

    if (product !== undefined) {
        console.log(product);
    }
    else {
        console.log("Product not found");
    }
}

findProduct(3);
findProduct(100);
let available = products.filter(p => p.stock > 0);

available.forEach(p => {
    console.log(p.name);
});
for (let p of products) {
    const { name, price } = p;

    console.log(name + " - Rs." + price);
}
const [first, second] = products;

console.log("First product:", first.name);
console.log("Second product:", second.name);
function addToCart(id) {
    let product = products.find(p => p.id === id);

    if (product === undefined) {
        console.log("Product not found");
    }
    else if (product.stock === 0) {
        console.log("Out of stock");
    }
    else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price
        });

        product.stock--;

        console.log(product.name + " added to cart.");
    }
}

addToCart(2);
addToCart(3);
addToCart(4);
addToCart(100);
cart.forEach((p, index) => {
    const { name, price } = p;

    console.log((index + 1) + ". " + name + " - Rs." + price);
});
let total = 0;

for (let p of cart) {
    total = total + p.price;
}

let discount = total * 0.10;

let finalTotal = total - discount;

console.log("Subtotal: Rs." + total.toFixed(2));
console.log("Discount (10%): Rs." + discount.toFixed(2));
console.log("Final total: Rs." + finalTotal.toFixed(2));