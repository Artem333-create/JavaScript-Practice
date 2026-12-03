// ==================================================================================
// Модуль 05.     Перебираючі
//                методи масивів
// ==================================================================================

// Умова
// Створи стрілочну функцію isAdult, яка приймає параметр age та повертає true,
// якщо вік не менше 18 років, і false в іншому випадку.
// Переклад:
// - isAdult — чи є повнолітнім.
// - age — вік.
// Використовуй скорочений запис стрілочної функції.
// Очікуваний результат:
// console.log(isAdult(20)); // true
// console.log(isAdult(15)); // false
// console.log(isAdult(18)); // true

// Рішення

// const isAdult = (age) => age >= 18;

// console.log(isAdult(20)); // true
// console.log(isAdult(15)); // false
// console.log(isAdult(18)); // true

// ==========================================================================================

// Умова:
// Створи стрілочну функцію getPrice, яка приймає параметр product і повертає його ціну.
//
// Очікуваний результат:
// console.log(getPrice(product)); // 50

// const product = {
//   name: "Apple",
//   price: 50,
// };

// Рішення:

// const product = {
//   name: "Apple",
//   price: 50,
// };
// const getPrice = (product) => product.price;

// console.log(getPrice(product)); // 50

// =========================================================================================

// Умова:
// Створи новий масив result, який міститиме ціни всіх товарів.
// Запиши стрілочну функцію безпосередньо всередині map().
//
// Очікуваний результат:
// console.log(result); // [20, 30, 40]

// const products = [
//   { name: "Apple", price: 20 },
//   { name: "Banana", price: 30 },
//   { name: "Orange", price: 40 },
// ];

// const products = [
//   {name: "Apple", price: 20},
//   {name: "Banana", price: 30},
//   {name: "Orange", price: 40},
// ];
// const result = products.map((product) => product.price);

// console.log(result); // [20, 30, 40]

// =========================================================================================

const students = [
  {name: "Alex", age: 20},
  {name: "Marco", age: 25},
  {name: "Denis", age: 22},
];
const names = students.map((student) => student.name);

console.log(names);
// ["Alex", "Marco", "Denis"]
