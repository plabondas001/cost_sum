let products = [
  { name: "shempo", price: 300 },
  { name: "shirt", price: 800 },
  { name: "pant", price: 1500 },
];

function totalCost(total) {
  let sum = 0;
  for (let prod of total) {
    sum += prod.price;
  }
  return sum;
}

let output = totalCost(products);
console.log(output);
