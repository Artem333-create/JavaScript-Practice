"use strict";

// =============================================================================
// Модуль 04. Об’єкти
// Перебір властивостей об’єктів
// =============================================================================

// -----------------------------------------------------------------------------
// Задача 04.01. Загальна кількість товарів
// Джерело — task-3.js, рядки 311–333
// -----------------------------------------------------------------------------
// Умова
// Підсумуй кількості з об’єкта через Object.values(). Спочатку розв’яжи задачу
// окремим блоком, потім — функцією.

// Параметри та позначення
// products — об’єкт із назвами товарів і кількостями

// Рішення
// {
//   const products = {
//     bread: 4,
//     milk: 6,
//     cheese: 9,
//   };
//   let total = 0;
//   const values = Object.values(products);
//   for (const value of values) {
//     total += value;
//   }
//   console.log(total);

//   // Завдання: напиши функцію countProducts(products), яка приймає об'єкт товарів і повертає їхню загальну кількість.

//   function countProducts(products) {
//     let total = 0;
//     const values = Object.values(products);

//     for (const value of values) {
//       total += value;
//     }
//     return total;
//   }

//   // Додана перевірка функції
//   console.log(countProducts(products)); // 19
// }

// -----------------------------------------------------------------------------
// Задача 04.02. Місткість контейнера
// Джерело — task-3.js, рядки 705–724
// -----------------------------------------------------------------------------
// Умова
// Підсумуй кількість товарів через Object.keys() і перевір, чи вони помістяться
// в контейнер.

// Параметри та позначення
// products — об’єкт із кількістю товарів
// containerSize — місткість контейнера

// Рішення
// {
// Напиши функцію isEnoughCapacity(products, containerSize).
// Переклад параметрів:
// Параметр	Значення
// products	Об'єкт товарів
// containerSize	Місткість контейнера
// Умова: порахувати загальну кількість товарів і перевірити,
// чи помістяться вони в контейнер.Функція повинна повернути true або false.

//   function isEnoughCapacity(products, containerSize) {
//     let total = 0;
//     const keys = Object.keys(products);
//     for (const key of keys) {
//       total += products[key];
//     }
//     return total <= containerSize;
//   }

//   console.log(isEnoughCapacity({ apples: 5, bananas: 8, oranges: 3 }, 20)); // true

//   console.log(isEnoughCapacity({ apples: 5, bananas: 8, oranges: 3 }, 10)); // false
// }
