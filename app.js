// 1. array with for of loop
const prices = [120, -5, 45, 0, -20, 80];

for (const price of prices) {
  if (price <= 0) {
    continue;
  }
  console.log(price);
}

// 2. array with for...in loop
const user = {
  name: "გიორგი",
  age: 28,
  role: "admin",
  isBlocked: false,
};

for (const key in user) {
  console.log(`${key}: ${user[key]}`);
}

// 3. array with for loop and a break
const systemLogs = ["INFO", "INFO", "WARNING", "ERROR", "INFO"];

for (let i = 0; i < systemLogs.length; i++) {
  if (systemLogs[i] === "ERROR") {
    console.log(`${i}`);
    break;
  }
}

// 4. array with switch
let score = 83;

switch (true) {
  case score >= 90:
    console.log("A");
    break;
  case score >= 80:
    console.log("B");
    break;
  case score >= 70:
    console.log("C");
    break;
  default:
    console.log("F");
}

// 5. array with for...of loop and if
const products = [
  { name: "Laptop", price: 2500, inStock: true },
  { name: "Mouse", price: 50, inStock: false },
  { name: "Keyboard", price: 150, inStock: true },
  { name: "Monitor", price: 600, inStock: false },
];

for (const product of products) {
  if (product.inStock === true && product.price > 100) {
    console.log(`${product.name}`);
  }
}
