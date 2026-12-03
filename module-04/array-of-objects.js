"use strict";

// =============================================================================
// Модуль 04. Об’єкти
// Масиви об’єктів
// =============================================================================

// -----------------------------------------------------------------------------
// Задача 04.03. Середня калорійність за день
// Джерело — task-3.js, рядки 726–745
// -----------------------------------------------------------------------------
// Умова
// Поверни середнє значення calories для записів за днями. Якщо записів немає,
// поверни 0.

// Параметри та позначення
// days — масив денних записів
// calories — кількість калорій за день

// Рішення
// {
//   function calcAverageCalories(days) {
//     if (days.length === 0) {
//       return 0;
//     }
//     let total = 0;
//     for (const day of days) {
//       total += day.calories;
//     }
//     return total / days.length;
//   }

//   console.log(
//     calcAverageCalories([
//       { day: 'monday', calories: 2000 },
//       { day: 'tuesday', calories: 2500 },
//       { day: 'wednesday', calories: 3000 },
//     ])
//   ); // 2500

//   console.log(calcAverageCalories([])); // 0
// }

// -----------------------------------------------------------------------------
// Задача 04.04. Сумарна ціна товарів
// Джерело — task-3.js, рядки 747–756
// -----------------------------------------------------------------------------
// Умова
// Перебери масив товарів, підсумуй їхні ціни та виведи суму.

// Параметри та позначення
// products — масив товарів
// price — ціна

// Рішення
// {
//   const products = [
//     { name: 'Apple', price: 20 },
//     { name: 'Banana', price: 35 },
//     { name: 'Orange', price: 40 },
//   ];
//   let total = 0;
//   for (const product of products) {
//     total += product.price;
//   }
//   console.log(total); // 95
// }

// -----------------------------------------------------------------------------
// Задача 04.05. Середня ціна товарів
// Джерело — task-3.js, рядки 758–787
// -----------------------------------------------------------------------------
// Умова
// Поверни середню ціну товарів. Якщо масив порожній, поверни 0.

// Параметри та позначення
// products — масив товарів
// price — ціна

// Рішення
// {
//   //

//   function calculateAveragePrice(products) {
//     if (products.length === 0) {
//       return 0;
//     }

//     let total = 0;
//     for (const product of products) {
//       total += product.price;
//     }
//     return total / products.length;
//   }

//   console.log(
//     calculateAveragePrice([
//       { name: 'Apple', price: 20 },
//       { name: 'Banana', price: 30 },
//       { name: 'Orange', price: 40 },
//     ])
//   ); // 30

//   console.log(
//     calculateAveragePrice([
//       { name: 'Milk', price: 40 },
//       { name: 'Bread', price: 20 },
//     ])
//   ); // 30

//   console.log(calculateAveragePrice([])); // 0
// }
