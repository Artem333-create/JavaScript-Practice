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
