// ==================================================
//                 Модуль 7. DOM
// ==================================================

// Для практики розкоментовуй тільки код однієї задачі за раз.
// DOM перевіряй у браузері через Live Server, а не в терміналі Node.js.

// ##################################################################
// ТЕМА. Пошук одного елемента — querySelector()
// ##################################################################

// ==================================================
// Завдання.       Пошук елемента за класом
// ==================================================

// Умова:
// Знайди елемент із класом message.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     '<p class="message">Hello World</p>'
//   );

//   // Рішення:
//   const message = document.querySelector('.message');

//   // Перевірка:
//   console.log(message);
// }

// ==================================================
// Завдання.       Пошук елемента за id
// ==================================================

// Умова:
// Знайди елемент із id title.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     '<h1 id="title">Welcome</h1>'
//   );

//   // Рішення:
//   const title = document.querySelector('#title');

//   // Перевірка:
//   console.log(title);
// }

// ##################################################################
// ТЕМА. Отримання та зміна тексту — textContent
// ##################################################################

// ==================================================
// Завдання.       Отримання тексту елемента
// ==================================================

// Умова:
// Знайди елемент із класом description.
// Виведи його текст у консоль.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     '<p class="description">Learning JavaScript</p>'
//   );

//   // Рішення:
//   const description = document.querySelector('.description');

//   // Перевірка:
//   console.log(description.textContent); // Learning JavaScript
// }

// ==================================================
// Завдання.       Отримання тексту елемента за id
// ==================================================

// Умова:
// Знайди елемент із id greeting.
// Виведи його текст у консоль.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     '<h2 id="greeting">Hello, Artem!</h2>'
//   );

//   // Рішення:
//   const greeting = document.querySelector('#greeting');

//   // Перевірка:
//   console.log(greeting.textContent); // Hello, Artem!
// }

// ==================================================
// Завдання.       Зміна тексту елемента
// ==================================================

// HTML:
// <h1 id="title">Welcome</h1>

// Умова:
// - Знайди елемент за id title.
// - Зміни його текст на JavaScript Developer.
// - Виведи новий текст у консоль.

// Рішення:

// const title = document.querySelector('#title');

// title.textContent = 'JavaScript Developer';

// // Перевірка:

// console.log(title.textContent); // JavaScript Developer

// ==================================================
// Завдання.       Зміна тексту елемента
// ==================================================

// Умова:
// Знайди елемент із класом message-change.
// Зміни його текст на I love JavaScript.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     '<p class="message-change">Hello</p>'
//   );

//   // Рішення:
//   const message = document.querySelector('.message-change');

//   message.textContent = 'I love JavaScript';

//   // Перевірка:
//   console.log(message.textContent); // I love JavaScript
// }

// ==================================================
// Завдання.       Зміна тексту заголовка
// ==================================================

// Умова:
// Знайди елемент із id title-change.
// Зміни його текст на JavaScript Developer.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     '<h1 id="title-change">Welcome</h1>'
//   );

//   // Рішення:
//   const title = document.querySelector('#title-change');

//   title.textContent = 'JavaScript Developer';

//   // Перевірка:
//   console.log(title.textContent); // JavaScript Developer
// }

// ##################################################################
// ТЕМА. Пошук та підрахунок елементів — querySelectorAll(), length
// ##################################################################

// ==================================================
// Завдання.       Підрахунок елементів за класом
// ==================================================

// Умова:
// Знайди всі li всередині .fruits.
// Виведи їх кількість.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `
//     <ul class="fruits">
//       <li>Apple</li>
//       <li>Banana</li>
//       <li>Orange</li>
//     </ul>
//     `
//   );

//   // Рішення:
//   const fruits = document.querySelectorAll('.fruits li');

//   // Перевірка:
//   console.log(fruits.length); // 3
// }

// ==================================================
// Завдання.       Підрахунок елементів за id
// ==================================================

// Умова:
// Знайди всі li всередині #students.
// Виведи їх кількість.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `
//     <ul id="students">
//       <li>Artem</li>
//       <li>Max</li>
//       <li>Anna</li>
//       <li>Denis</li>
//     </ul>
//     `
//   );

//   // Рішення:
//   const students = document.querySelectorAll('#students li');

//   // Перевірка:
//   console.log(students.length); // 4
// }

// ==================================================
// Завдання.       Пошук вкладених елементів
// ==================================================

// Умова:
// Знайди всі li тільки всередині .products.
// Виведи їх кількість.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `
//     <ul class="products">
//       <li>Phone</li>
//       <li>Laptop</li>
//       <li>Tablet</li>
//     </ul>

//     <ul class="other-colors">
//       <li>Red</li>
//       <li>Blue</li>
//     </ul>
//     `
//   );

//   // Рішення:
//   const products = document.querySelectorAll('.products li');

//   // Перевірка:
//   console.log(products.length); // 3
// }

// ##################################################################
// ТЕМА. Перебір DOM-елементів — forEach()
// ##################################################################

// ==================================================
// Завдання.       Перебір DOM-елементів
// ==================================================

// Умова:
// Знайди всі елементи з класом animal.
// Через forEach() виведи текст кожного елемента.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `
//     <ul>
//       <li class="animal">Cat</li>
//       <li class="animal">Dog</li>
//       <li class="animal">Lion</li>
//     </ul>
//     `
//   );

//   // Рішення:
//   const animals = document.querySelectorAll('.animal');

//   // Перевірка:
//   animals.forEach(animal => {
//     console.log(animal.textContent);
//   });
// }

// Результат:
// Cat
// Dog
// Lion

// ==================================================
// Завдання.       Перебір вкладених елементів
// ==================================================

// Умова:
// Знайди всі li всередині #cities.
// Через forEach() виведи текст кожного міста.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `
//     <ul id="cities">
//       <li>Lutsk</li>
//       <li>Kyiv</li>
//       <li>Lviv</li>
//     </ul>
//     `
//   );

//   // Рішення:
//   const cities = document.querySelectorAll('#cities li');

//   // Перевірка:
//   cities.forEach(city => {
//     console.log(city.textContent);
//   });
// }

// Результат:
// Lutsk
// Kyiv
// Lviv

// =====================================================
// Завдання.   Перебір HTML-елементів через forEach()
// =====================================================

// {
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `<ul class="cars">
//       <li>BMW</li>
//       <li>Audi</li>
//       <li>Toyota</li>
//     </ul>`
//   );

// Умова:
// - Знайди всі li всередині .cars.
// - Збережи їх у змінну cars.
// - Перебери елементи за допомогою forEach().
// - Виведи текст кожного елемента в консоль.

//   const cars = document.querySelectorAll('.cars li');

//   cars.forEach(car => {
//     console.log(car.textContent);
//   });
// }

// ==================================================
// Завдання.       Закріплення forEach()
// ==================================================

// Умова:
// Знайди всі li всередині .colors.
// Виведи текст кожного елемента.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `
//     <ul class="colors">
//       <li>Red</li>
//       <li>Green</li>
//       <li>Blue</li>
//     </ul>
//     `
//   );

//   // Рішення:
//   const colors = document.querySelectorAll('.colors li');

//   // Перевірка:
//   colors.forEach(color => {
//     console.log(color.textContent);
//   });
// }

// Результат:
// Red
// Green
// Blue

// ##################################################################
// ТЕМА. Створення HTML-елементів — createElement()
// ##################################################################

// ==================================================
// Завдання.       Створення HTML-елемента
// ==================================================

// HTML, який потрібно створити:
// <p>Learning JavaScript</p>

// Умова:
// Створи елемент p.
// Додай текст Learning JavaScript.

// {
//   // Рішення:
//   const paragraph = document.createElement('p');

//   paragraph.textContent = 'Learning JavaScript';

//   // Перевірка:
//   console.log(paragraph);
// }

// ==================================================
// Завдання.       Створення кнопки
// ==================================================

// HTML, який потрібно створити:
// <button>Click me</button>

// Умова:
// Створи елемент button.
// Додай текст Click me.

// {
//   // Рішення:
//   const button = document.createElement('button');

//   button.textContent = 'Click me';

//   // Перевірка:
//   console.log(button);
// }

// ##################################################################
// ТЕМА. Додавання елементів — append()
// ##################################################################

// ==================================================================
//  !!!!               Запам'ятай послідовність:              !!!!

//  !!!!       Знайшли → Створили → Заповнили → Додали.       !!!!
// ==================================================================

// ==================================================================
// Завдання.       Додавання елемента на сторінку
// ==================================================================

// HTML, який потрібно створити:
// <p>I love JavaScript</p>

// Умова:
// Створи елемент p.
// Додай текст I love JavaScript.
// Встав створений елемент у body через append().

// {
//   // Рішення:
//   const paragraph = document.createElement('p');

//   paragraph.textContent = 'I love JavaScript';

//   document.body.append(paragraph);
// }

// ================================================================
// Завдання.       Створення та додавання елемента в контейнер
// ================================================================

// Умова:
// - Знайди елемент із класом container.
// - Створи елемент p у змінній paragraph.
// - Додай текст I am learning JavaScript.
// - Встав абзац усередину контейнера.

// {
// HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     '<div class="container"></div>'
//   );

//   // Рішення:
//   const container = document.querySelector('.container');

//   const paragraph = document.createElement('p');

//   paragraph.textContent = 'I am learning JavaScript';

//   container.append(paragraph);
// }

// Результат на сторінці:
// <div class="container">
//   <p>I am learning JavaScript</p>
// </div>

// - document.body.append() — додаємо елемент у тіло сторінки.
// - container.append() — додаємо елемент у конкретний контейнер.

// ===========================================================
// Завдання.       Додавання нового елемента до списку
// ===========================================================

// Умова:
// - Знайди список із класом fruits.
// - Створи новий елемент li.
// - Додай текст Orange.
// - Встав створений елемент у список.

// {
// HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `<ul class="fruits">
//       <li>Apple</li>
//       <li>Banana</li>
//     </ul>`
//   );

//   // Рішення:
//   const fruits = document.querySelector('.fruits');
//   const item = document.createElement('li');

//   item.textContent = 'Orange';

//   fruits.append(item);
// }

// ##################################################################
// ТЕМА. Видалення елементів — remove()
// ##################################################################

// ================================================================
// Завдання.            Видалення HTML-елемента
// ================================================================

// Умова:
// - Знайди абзац за id message.
// - Збережи його у змінну message.
// - Видали абзац зі сторінки.

// {
// HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `<div class="container">
//       <p id="message">Hello JavaScript</p>
//       <button>Click me</button>
//     </div>`
//   );

// //  Рішення:
//   const message = document.querySelector('#message');

//   message.remove();
// }

// ##################################################################
// ТЕМА. Робота з CSS-класами — classList
// ##################################################################

// ==================================================
// Завдання.       Додавання CSS-класу
// ==================================================

// Умова:
// - Знайди елемент із класом message.
// - Додай йому клас active.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     '<p class="message">Hello JavaScript</p>'
//   );

//   // Рішення:
//   const message = document.querySelector('.message');

//   message.classList.add('active');

//   // Перевірка:
//   console.log(message.className); // message active
// }

// ==================================================
// Завдання.       Видалення CSS-класу
// ==================================================

// Умова:
// - Знайди елемент із класом button.
// - Видали клас disabled.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     '<button class="button disabled">Submit</button>'
//   );

//   // Рішення:
//   const button = document.querySelector('.button');

//   button.classList.remove('disabled');

//   // Перевірка:
//   console.log(button.className); // button
// }

// ====================================================
// Завдання.        Перемикання CSS-класу
// ====================================================

// Умова:
// - Знайди елемент із класом menu.
// - Перемкни клас active.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     '<div class="menu">Navigation</div>'
//   );

//   // Рішення:
//   const menu = document.querySelector('.menu');

//   menu.classList.toggle('active');

//   // Перевірка:
//   console.log(menu.className); // menu active
// }

// toggle() — якщо класу немає, додає його.
// Якщо клас уже є, видаляє його.

// ====================================================
// Завдання.       Перевірка наявності CSS-класу
// ====================================================

// Умова:
// - Знайди елемент із класом button.
// - Перевір наявність класу active.
// - Виведи результат у консоль.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     '<button class="button active">Start</button>'
//   );

//   // Рішення:
//   const button = document.querySelector('.button');

//   console.log(button.classList.contains('active')); // true
// }

// contains() — повертає true, якщо клас є.
// Якщо класу немає, повертає false.

// =========================================================
// Завдання.       Перевірка стану меню через if...else
// =========================================================

// Умова:
// - Знайди елемент із класом menu.
// - Якщо елемент має клас active, виведи Menu is open.
// - Інакше виведи Menu is closed.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     '<div class="menu active">Navigation</div>'
//   );

//   // Рішення:
//   const menu = document.querySelector('.menu');

//   if (menu.classList.contains('active')) {
//     console.log('Menu is open');
//   } else {
//     console.log('Menu is closed');
//   }
// }

// Результат: Menu is open

// contains() повертає true або false.
// if — якщо умова правильна.
// else — якщо умова неправильна.
// У else не потрібно писати додаткову умову.

// ======================================================
// Завдання.       Перевірка стану модального вікна
// ======================================================

// Умова:
// - Знайди елемент із класом modal.
// - Якщо елемент має клас is-open, виведи Modal is open.
// - Інакше виведи Modal is closed.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     '<div class="modal is-open">Modal window</div>'
//   );

//   // Рішення:
//   const modal = document.querySelector('.modal');

//   if (modal.classList.contains('is-open')) {
//     console.log('Modal is open');
//   } else {
//     console.log('Modal is closed');
//   }
// }

// Результат: Modal is open

// ==================================================
// Завдання.       Перемикання класу через if...else
// ==================================================

// Умова:
// - Знайди елемент із класом menu.
// - Якщо елемент має клас active, видали його.
// - Інакше додай клас active.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     '<div class="menu">Navigation</div>'
//   );

//   // Рішення:
//   const menu = document.querySelector('.menu');

//   if (menu.classList.contains('active')) {
//     menu.classList.remove('active');
//   } else {
//     menu.classList.add('active');
//   }

//   // Перевірка:
//   console.log(menu.className); // menu active
// }

// Ця логіка аналогічна методу classList.toggle().
// Якщо клас є — видаляємо.
// Якщо класу немає — додаємо.

// ##################################################################
// ТЕМА. Обробка подій — addEventListener(), click
// ##################################################################

// ==================================================
// Завдання.       Обробка натискання кнопки
// ==================================================

// Умова:
// - Знайди кнопку за id start.
// - Додай слухач події click.
// - При натисканні виведи Button clicked.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     '<button id="start">Start</button>'
//   );

//   // Рішення:
//   const button = document.querySelector('#start');

//   button.addEventListener('click', () => {
//     console.log('Button clicked');
//   });
// }

// ==================================================
// Завдання.       Виведення привітання при натисканні
// ==================================================

// Умова:
// - Знайди кнопку із класом login.
// - При натисканні виведи Welcome Artem!.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     '<button class="login">Log in</button>'
//   );

//   // Рішення:
//   const login = document.querySelector('.login');

//   login.addEventListener('click', () => {
//     console.log('Welcome Artem!');
//   });
// }

// ==================================================
// Завдання.       Зміна тексту після натискання
// ==================================================

// Умова:
// - Знайди кнопку та абзац.
// - Додай до кнопки слухач події click.
// - При натисканні зміни текст абзацу.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `<button class="button">Click me</button>
//      <p class="message">Hello</p>`
//   );

//   // Рішення:
//   const button = document.querySelector('.button');
//   const message = document.querySelector('.message');

//   button.addEventListener('click', () => {
//     message.textContent = 'I love JavaScript';
//   });
// }

// ======================================================
//                        ПІДКАЗКИ
// ======================================================

// addEventListener() — додає слухач події.
// click — натискання.
// () => {} — функція, яка виконується після події.

// console.log() — виводить інформацію в консоль.
// textContent — отримує або змінює текст елемента.

// Знайшли → Додали слухач → Виконали дію.

// ======================================================
// Завдання.       Додавання класу після натискання
// ======================================================

// Умова:
// - Знайди кнопку та меню.
// - Додай до кнопки слухач події click.
// - При натисканні додай меню клас active.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `<button class="open-btn">Open menu</button>
//      <div class="menu">Navigation</div>`
//   );

//   // Рішення:
//   const button = document.querySelector('.open-btn');
//   const menu = document.querySelector('.menu');

//   button.addEventListener('click', () => {
//     menu.classList.add('active');
//   });
// }

// ====================================================
// Завдання.       Перемикання класу після натискання
// ====================================================

// Умова:
// - Знайди кнопку та модальне вікно.
// - При кожному натисканні перемикай клас is-open.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `<button class="toggle-btn">Open / Close</button>
//      <div class="modal">Modal window</div>`
//   );

//   // Рішення:
//   const button = document.querySelector('.toggle-btn');
//   const modal = document.querySelector('.modal');

//   button.addEventListener('click', () => {
//     modal.classList.toggle('is-open');
//   });
// }

// button — елемент, на який натискаємо.
// modal — елемент, який змінюємо.

// ==========================================================
// Завдання.       Видалення елемента після натискання
// ==========================================================

// Умова:
// - Знайди кнопку та абзац.
// - При натисканні повністю видали абзац зі сторінки.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `<button class="delete-btn">Delete</button>
//      <p class="message">Hello JavaScript</p>`
//   );

//   // Рішення:
//   const button = document.querySelector('.delete-btn');
//   const message = document.querySelector('.message');

//   button.addEventListener('click', () => {
//     message.remove();
//   });
// }

// remove() — видаляє весь HTML-елемент.
// classList.remove() — видаляє лише CSS-клас.

// ##################################################################
// ТЕМА. Лічильники — click, let, арифметичні операції
// ##################################################################

// ==================================================
// Завдання.       Лічильник натискань у консолі
// ==================================================

// Умова:
// - Знайди кнопку.
// - Створи змінну count зі значенням 0.
// - При кожному натисканні збільшуй число на одиницю.
// - Виводь поточне значення у консоль.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     '<button class="counter-btn">Click me</button>'
//   );

//   // Рішення:
//   const button = document.querySelector('.counter-btn');

//   let count = 0;

//   button.addEventListener('click', () => {
//     count += 1;
//     console.log(count);
//   });
// }

// Результат після натискань:
// 1
// 2
// 3
// 4

// let — використовуємо, коли значення змінюється.
// += 1 — збільшуємо число на одиницю.
// -= 1 — зменшуємо число на одиницю.

// Поза функцією — створюємо лічильник.
// Усередині функції — змінюємо його значення.

// Цикл for не потрібен, оскільки кожне натискання
// повторно запускає функцію.

// ==================================================
// Завдання.       Лічильник на сторінці
// ==================================================

// Умова:
// - Знайди кнопку та абзац.
// - Створи змінну count зі значенням 10.
// - При кожному натисканні зменшуй число на одиницю.
// - Відображай поточне число в абзаці.

// {
//   // HTML:
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `<button class="minus-btn">-1</button>
//      <p class="result">10</p>`
//   );

//   // Рішення:
//   const button = document.querySelector('.minus-btn');
//   const result = document.querySelector('.result');

//   let count = 10;

//   button.addEventListener('click', () => {
//     count -= 1;
//     result.textContent = count;
//   });
// }

// Результат після натискань:
// 9
// 8
// 7

// button — HTML-кнопка.
// result — HTML-абзац.
// count — змінна, яка зберігає число.

// textContent — властивість, а не метод.
// result.textContent = count — правильно.
// result.textContent(count) — неправильно.

// 'count' — звичайний текст.
// count — значення змінної.

// ==================================================
// Завдання. Підрахунок введених символів
// ==================================================

// Умова:
// - Знайди поле введення та абзац.
// - Додай слухача події input.
// - При введенні тексту відображай кількість символів.

// {
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `
//     <input type="text" class="text-input">
//     <p class="counter">0</p>
//     `
//   );

//   const input = document.querySelector('.text-input');
//   const counter = document.querySelector('.counter');

//   input.addEventListener('input', () => {
//     counter.textContent = input.value.length;
//   });
// }

// ====================================================
// Завдання.       Очищення поля введення
// ====================================================

// Умова:
// - Знайди поле введення та кнопку.
// - Додай слухача події click на кнопку.
// - При натисканні очисти поле введення.

// {
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `
//     <input type="text" class="email-input">
//     <button class="clear-btn">Clear</button>
//     `
//   );

//   const input = document.querySelector('.email-input');
//   const button = document.querySelector('.clear-btn');

//   button.addEventListener('click', () => {
//     input.value = '';
//   });
// }

// =======================================================
// Завдання.      Виведення тексту та очищення поля
// =======================================================

// Умова:
// - Знайди поле введення, кнопку та абзац.
// - Додай слухача події click на кнопку.
// - Виведи введений текст в абзац.
// - Очисти поле введення.

// {
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `
//     <input type="text" class="name-input">
//     <button class="show-btn">Show</button>
//     <p class="result"></p>
//     `
//   );

//   const input = document.querySelector('.name-input');
//   const button = document.querySelector('.show-btn');
//   const result = document.querySelector('.result');

//   button.addEventListener('click', () => {
//     result.textContent = input.value;
//     input.value = '';
//   });
// }

// ==================================================
// Передавання значення поля введення в абзац
// ==================================================

// Умова:
// Знайди поле введення з класом email та абзац
// з класом output. Передай значення поля введення
// в текстовий вміст абзацу.

// document.body.insertAdjacentHTML(
//   'beforeend',
//   `
//     <input class="email" value="artem@gmail.com">
//     <p class="output"></p>
//   `
// );

// // Рішення

// const email = document.querySelector('.email');
// const output = document.querySelector('.output');

// output.textContent = email.value;

// Очікуваний результат на сторінці:
// artem@gmail.com

// Підказка:
// value — значення поля введення.
// textContent — текстовий вміст елемента.
// Куди записуємо = звідки беремо.

// ====================================================
// Відображення міста після натискання на кнопку
// ====================================================

// Умова:
// Знайди поле введення, кнопку та абзац.
// Після натискання на кнопку передай значення
// поля введення в текстовий вміст абзацу.

// document.body.insertAdjacentHTML(
//   'beforeend',
//   `
//     <input class="city" type="text">
//     <button class="btn">Показати місто</button>
//     <p class="city-output"></p>
//   `
// );

// // Рішення

// const city = document.querySelector('.city');
// const button = document.querySelector('.btn');
// const cityOutput = document.querySelector('.city-output');

// button.addEventListener('click', () => {
//   cityOutput.textContent = city.value;
// });

// Перевірка:
// Вводимо Берлін та натискаємо кнопку.
// В абзаці повинно з'явитися Берлін.

// Підказка:
// value — отримуємо значення поля.
// textContent — змінюємо текст абзацу.
// click — натискання.
// Змінні використовуємо без лапок.

// ##################################################################
// ТЕМА. Поле введення та текст на сторінці — value і textContent
// ##################################################################

// Для практики розкоментовуй тільки код однієї задачі за раз.
// Виділи код від // { до // } та натисни Ctrl + /.
// Перевіряй результат у браузері через Live Server.

// value — значення поля введення.
// textContent — текстовий вміст елемента.

// Зліва від = пишемо, куди записуємо.
// Справа від = пишемо, звідки беремо.

// ==================================================
// Завдання.       Копіювання міста з абзацу в поле
// ==================================================

// Умова:
// - Знайди абзац із назвою міста та порожнє поле.
// - Скопіюй назву міста в поле одразу після
//   завантаження сторінки.

// {
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `
//     <p class="city">Львів</p>
//     <label>Місто доставки <input class="address" type="text"></label>
//     `
//   );

//   const city = document.querySelector('.city');
//   const address = document.querySelector('.address');

//   address.value = city.textContent;
// }

// Перевірка:
// В абзаці та в полі має бути слово «Львів».
// Заміни Львів на Луцьк у розмітці й онови сторінку.

// Підказка:
// city — місто.
// address — адреса.
// Читаємо текст абзацу й записуємо його в поле.

// ==================================================
// Завдання.       Підстановка готової відповіді
// ==================================================

// Умова:
// - Знайди кнопку та поле введення.
// - Після натискання на кнопку запиши її текст у поле.
// - Користувач повинен мати можливість дописати текст.

// {
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `
//     <button class="reply" type="button">Дякую!</button>
//     <label>Відповідь <input class="answer" type="text"></label>
//     `
//   );

//   const reply = document.querySelector('.reply');
//   const answer = document.querySelector('.answer');

//   reply.addEventListener('click', () => {
//     answer.value = reply.textContent;
//   });
// }

// Перевірка:
// Натисни кнопку «Дякую!».
// У полі введення з'явиться «Дякую!».
// Допиши вручну «До зустрічі!».

// Підказка:
// reply — відповідь на кнопці.
// answer — поле для відповіді.
// click — натискання.
// reply.textContent — отримуємо текст кнопки.
// answer.value — записуємо текст у поле.

// ==================================================
// Завдання.       Попередній перегляд підпису
// ==================================================

// Умова:
// - Знайди поле введення та елемент span.
// - Додай слухача події input.
// - Під час введення відображай текст під полем.
// - При видаленні символів також оновлюй текст.

// {
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `
//     <label>Підпис <input class="caption" type="text"></label>
//     <p>Попередній перегляд — <span class="preview"></span></p>
//     `
//   );

//   const caption = document.querySelector('.caption');
//   const preview = document.querySelector('.preview');

//   caption.addEventListener('input', () => {
//     preview.textContent = caption.value;
//   });
// }

// Перевірка:
// Введи слово «Море».
// Під полем одразу з'явиться «Море».
// Видали останню літеру.
// У полі та під ним залишиться «Мор».

// Підказка:
// caption — підпис.
// preview — попередній перегляд.
// input — подія введення тексту.
// caption.value — звідки беремо текст.
// preview.textContent — куди записуємо текст.

// ==================================================
// Завдання.       Персональне привітання
// ==================================================

// Умова:
// - Знайди поле введення та абзац.
// - Під час введення імені показуй привітання.
// - Якщо поле порожнє або містить лише пробіли,
//   відображай «Привіт, гостю!».

// {
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `
//     <label>Ім'я <input class="username" type="text"></label>
//     <p class="greeting">Привіт, гостю!</p>
//     `
//   );

//   const username = document.querySelector('.username');
//   const greeting = document.querySelector('.greeting');

//   username.addEventListener('input', () => {
//     const name = username.value.trim();

//     if (name === '') {
//       greeting.textContent = 'Привіт, гостю!';
//     } else {
//       greeting.textContent = `Привіт, ${name}!`;
//     }
//   });
// }

// Перевірка:
// Вводимо Артем — Привіт, Артем!
// Вводимо Максим — Привіт, Максим!
// Видаляємо текст — Привіт, гостю!

// Підказка:
// username — ім'я користувача.
// greeting — привітання.
// trim() — прибирає пробіли на початку та в кінці рядка.
// if — якщо.
// else — інакше.
// === '' — перевірка на порожній рядок.
// ${name} — підставляємо значення змінної.

// ==================================================
// Завдання.       Чернетка та збережений текст
// ==================================================

// Умова:
// - Знайди поле введення, кнопку та два елементи span.
// - Під час введення показуй текст у чернетці.
// - Після натискання на кнопку «Зберегти»
//   передай текст у другий елемент span.
// - Очисть поле введення та чернетку.
// - Збережений текст залиш на сторінці.

// {
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `
//     <label>Нотатка <input class="note" type="text"></label>
//     <button class="save" type="button">Зберегти</button>
//     <p>Чернетка — <span class="draft"></span></p>
//     <p>Збережено — <span class="saved"></span></p>
//     `
//   );

//   const note = document.querySelector('.note');
//   const save = document.querySelector('.save');
//   const draft = document.querySelector('.draft');
//   const saved = document.querySelector('.saved');

//   note.addEventListener('input', () => {
//     draft.textContent = note.value;
//   });

//   save.addEventListener('click', () => {
//     saved.textContent = note.value;
//     note.value = '';
//     draft.textContent = '';
//   });
// }

// Перевірка:
// Введи «Купити хліб» і натисни «Зберегти».
// Введи «Купити молоко» без натискання кнопки.

// Результат:
// Чернетка — Купити молоко
// Збережено — Купити хліб

// Підказка:
// note — нотатка.
// save — зберегти.
// draft — чернетка.
// saved — збережений текст.

// Спочатку передаємо значення, потім очищаємо поле.
// Програмна зміна value не викликає подію input.
// Тому чернетку очищаємо окремо.
// Після оновлення сторінки збережений текст зникне.

// ==================================================
// Завдання.       Список покупок
// ==================================================

// Умова:
// - Знайди поле введення, кнопку, абзац та список.
// - Після натискання на кнопку отримай назву товару.
// - Якщо поле порожнє, покажи повідомлення про помилку.
// - Створи новий елемент li.
// - Запиши в нього назву товару.
// - Додай товар у кінець списку.
// - Очисть поле введення та повідомлення про помилку.

// {
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `
//     <label>Товар <input class="product" type="text"></label>
//     <button class="add" type="button">Додати</button>
//     <p class="hint"></p>
//     <ul class="list"></ul>
//     `
//   );

//   const product = document.querySelector('.product');
//   const add = document.querySelector('.add');
//   const hint = document.querySelector('.hint');
//   const list = document.querySelector('.list');

//   add.addEventListener('click', () => {
//     const name = product.value.trim();

//     if (name === '') {
//       hint.textContent = 'Введи назву товару';
//       return;
//     }

//     const item = document.createElement('li');

//     item.textContent = name;

//     list.append(item);

//     product.value = '';
//     hint.textContent = '';
//   });
// }

// Перевірка:
// Введи «Хліб» та натисни кнопку.
// Введи «Молоко» та натисни кнопку.
// Введи «Яблука» та натисни кнопку.

// Очікуваний результат:
// - Хліб
// - Молоко
// - Яблука

// Натисни кнопку з порожнім полем.
// Повинно з'явитися повідомлення «Введи назву товару».

// Підказка:
// product — товар.
// add — додати.
// hint — підказка.
// list — список.
// item — елемент списку.

// trim() — прибирає зайві пробіли по краях.
// return — припиняє виконання поточної функції.
// createElement('li') — створює новий елемент.
// textContent — записує текст в елемент.
// append() — додає елемент у кінець списку.
// value = '' — очищає поле введення.

// ==================================================
// Завдання.       Лічильник символів пароля
// ==================================================

// Умова:
// - Знайди поле введення пароля та абзац.
// - Додай слухача події input.
// - Під час введення пароля підраховуй кількість символів.
// - Відображай результат у форматі «Введено символів: 5».
// - При видаленні символів оновлюй лічильник.

// {
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `
//     <input class="password" type="password">
//     <p class="result">Введено символів: 0</p>
//     `
//   );

//   const password = document.querySelector('.password');
//   const result = document.querySelector('.result');

//   password.addEventListener('input', () => {
//     result.textContent = `Введено символів: ${password.value.length}`;
//   });
// }

// Перевірка:
// Вводимо 123 — Введено символів: 3
// Вводимо 12345 — Введено символів: 5
// Очищаємо поле — Введено символів: 0

// Підказка:
// password — пароль.
// result — результат.
// input — подія введення тексту.
// value — поточне значення поля.
// length — кількість символів.
// textContent — текстовий вміст елемента.
// ${} — вставляє значення виразу в шаблонний рядок.

// Спочатку отримуємо значення поля.
// Потім визначаємо кількість символів.
// Після цього записуємо результат в абзац.

// ====================================================
// Завдання.       Перевірка довжини пароля
// ====================================================

// Умова:
// - Знайди поле введення пароля та абзац.
// - Додай слухача події input.
// - Якщо пароль містить менше ніж 6 символів,
//   покажи повідомлення «Пароль занадто короткий».
// - Якщо пароль містить 6 або більше символів,
//   покажи повідомлення «Пароль підходить».
// - Оновлюй повідомлення під час введення та видалення символів.

// {
//   document.body.insertAdjacentHTML(
//     'beforeend',
//     `
//     <h2>Перевірка пароля</h2>
//     <input class="password" type="password"
//       placeholder="Введіть пароль">
//     <p class="result"></p>
//     `
//   );

//   const password = document.querySelector('.password');
//   const result = document.querySelector('.result');

//   password.addEventListener('input', () => {
//     if (password.value.length < 6) {
//       result.textContent = 'Пароль занадто короткий';
//     } else {
//       result.textContent = 'Пароль підходить';
//     }
//   });
// }

// Перевірка:
// 123      — Пароль занадто короткий.
// 12345    — Пароль занадто короткий.
// 123456   — Пароль підходить.
// 12345678 — Пароль підходить.

// Підказка:
// password — пароль.
// result — результат.
// input — подія введення тексту.
// value — поточне значення поля.
// length — кількість символів.
// textContent — текстовий вміст елемента.
// if — якщо.
// else — інакше.
// < — менше ніж.

// Логіка:
// Слухаємо зміни в полі введення.
// Отримуємо довжину пароля.
// Перевіряємо умову.
// Залежно від результату змінюємо текст абзацу.
// ===============================================================

/* Task-1 */

// 1 - отримай body елемент і виведи його в консоль;
// const body = document.querySelector("body");
// console.log(body);

// 2 - отримай елемент id="title" і виведи його в консоль;
// const title = document.querySelector("#title");
// console.log(title);

// 3 - отримай елемент class="list" і виведи його в консоль;
// const list = document.querySelector(".list");
// console.log(list);

// 4 - отримай всі елементи з атрибутом data-topic і виведи їх в консоль;
// const data = document.querySelectorAll("[data-topic]");
// console.log(data);

// 5 - отримай перший елемент з списку всіх елементів з атрибутом data-topic і виведи його в консоль;
// const dataTopic = document.querySelector("[data-topic]");
// console.log(dataTopic);
// 6 - отримай останній елемент з списку всіх елементів з атрибутом data-topic і виведи його в консоль;
// console.log(list.lastElementChild); // якщо тато є
// console.log(data[data.length - 1]); // якщо тато пішов за хлібом

// 7 - який елемент є сусідом для h1? Знайти і виведи його в консоль;
// console.log(title.nextElementSibling);

// 8 - по тегу h3 знайти всі заголовки та виведи їх у консоль;
// const titles = document.querySelectorAll("h3");
// console.log(titles);

// 9 - для кожного елемента h3 додай class="active", який змінить колір заголовка на червоний колір
// titles.forEach((item) => item.classList.add("active"));
// console.log(titles);
// 10 - знайти елемент li який має атрибут data-topic з значенням "navigation" і виведи його в консоль;
// const data2 = document.querySelector("[data-topic=navigation]");
// console.log(data2);

// 11 - додай для знайденого елемента data-topic="navigation" атрибут style і зроби його backgroundColor жовтим
// data2.style.backgroundColor = "yellow";

// 12 - у елемента data-topic="navigation" знайди елемент p і зміни його текст на "Я змінив тут текст!".
// data2.querySelector("p").textContent = "Я змінив тут текст!";
// 13 - створи const currentTopic = "manipulation"; після цього знайди елемент у якого атрибут data-topic має значення,
// яке зберігається у змінній currentTopic і виведи його в консоль;
// const currentTopic = "manipulation";
// const data3 = document.querySelector(`[data-topic=${currentTopic}]`);
// console.log(data3);

// 14 - додай до знайденого елемента атрибут style і зроби його backgroundColor блакитним;
// data3.style.backgroundColor = "lightblue";
// console.log(data3);
// 15 - знайти в документі заголовок, який має class="completed" і виведи його в консоль;
// const heading = document.querySelector("h3.completed");
// console.log(heading);

// 16 - видали елемент li в якому знаходиться заголовок, який має class="completed"
// heading.parentElement.remove();

// 17 - після заголовка h1 (перед списком) додай новий елемент p і задай йому наступний текст: "Об'єктна модель документа (Document Object Model)"
// const createdElement = document.createElement("p"); //повертає посилання на елемент
// const createdHTML = "<p>Об'єктна модель документа (Document Object Model)</p>"; //створює рядок
// createdElement.textContent = "Об'єктна модель документа (Document Object Model)"
// title.insertAdjacentElement('afterend', createdElement);//приймає посилання на елемент
// title.insertAdjacentHTML("afterend", createdHTML); //приймає рядок
// console.log(title);
// title.append(createdElement);//не підходить. бо створює дитину, а не сусіда. Приймає посилання на елемент
// console.log(list.textContent);
// list.textContent = 'AAA'
// title.innerHTML = createdHTML;//не підходить. видаляє вміст і присвоює рядок.
// title.after(createdText)//приймає посилання на елемент.
// title.after(createdText)

// 18 - додай новий елемент списку у кінець списка, його заголовок це - "Властивість innerHTML" а опис (p) - "Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу". тобто, потрібно створити елемент LI потім наповнити H3 та P і готову LI закинути у кінець списку

// const listItem = document.createElement('li');
// listItem.innerHTML = '<h3>Властивість innerHTML</h3>';
// list.insertAdjacentElement('beforeend', listItem);
// console.log(list);
// const paragraph = document.createElement('p');
// paragraph.textContent = 'Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу'
// listItem.append(paragraph);

// 19 - зроби це саме, але використовуй шаблонні рядки та метод insertAdjacentHTML()

// const markup = `<li><h3>Властивість innerHTML</h3><p>Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу</p></li>`;
// console.log(markup);
// list.insertAdjacentHTML("beforeend", markup);
// 20 - очисти список
// list.innerHTML = "";

/* Task-2 */
// Створіть контейнер div (з класом number-container) в HTML-документі
// та динамічно створіть 100 блоків (з класом number) наповнивши їх рандомними
// числами від 1 до 100 і додайте їх до контейнера div(numberContainer).
// Парні числа повинні мати зелений фон (додати клас even),
// Непарні числа - жовтий фон (додати клас odd).

// const randomNumber = () => Math.floor(Math.random() * 100) + 1;

// const container = document.createElement("div");
// container.classList.add("number-container");
// list.after(container);
// const divArray = [];
// const randomNumber = () => Math.floor(Math.random() * 100) + 1;

// for (let i = 1; i <= 100; i += 1) {
//   const innerDiv = document.createElement("div");
//   innerDiv.classList.add("number");
//   const randomNum = randomNumber();
//   innerDiv.textContent = randomNum;
//   if (randomNum % 2 === 0) {
//     innerDiv.classList.add("even");
//   } else {
//     innerDiv.classList.add("odd");
//   }
//   divArray.push(innerDiv);
// }
// container.append(...divArray);

/* Task-3 */
// Створіть ul з класом product-list.

// Динамічно створіть 15 елементів li з класом product.

// Кожен li повинен містити:
// - h3 з текстом "Product №1", "Product №2" і так далі;
// - p з текстом "Ціна: 100 грн";

// 1 - кожному другому li додайте клас even-product;
// 2 - кожному третьому li додайте клас popular;
// 3 - кожному п'ятому li додайте клас sale;
// 4 - елементам з класом sale змініть колір тексту на red;
// 5 - усім h3 задайте fontSize: 20px;
// 6 - додайте всі li до product-list.
