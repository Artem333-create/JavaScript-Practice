"use strict";

// =============================================================================
// Модуль 04. Об’єкти
// Методи об’єктів
// =============================================================================

// -----------------------------------------------------------------------------
// Задача 04.06. Рахунок та історія транзакцій
// Джерело — task-2.js, рядки 89–181
// -----------------------------------------------------------------------------
// Умова
// Реалізуй об’єкт рахунку з поповненням, зняттям коштів, перевіркою балансу,
// пошуком транзакції за ідентифікатором і підсумком за типом. Якщо коштів
// бракує, виведи повідомлення.

// Параметри та позначення
// amount — сума
// type — тип транзакції
// id — ідентифікатор транзакції

// Рішення
// {
//   const Transaction = {
//     DEPOSIT: 'deposit',
//     WITHDRAW: 'withdraw',
//   };

//   /*
//    * Кожна транзакція це об'єкт із властивостями: id, type та amount
//    */

//   const account = {
//     // Поточний баланс рахунку
//     balance: 0,

//     // Історія транзакцій
//     transactions: [],

//     /*
//      * Метод створює та повертає об'єкт транзакції.
//      * Приймає суму та тип транзакції.
//      */
//     createTransaction(amount, type) {
//       const obj = { id: amount, amount, type };
//       return obj;
//     },

//     /*
//      * Метод, що відповідає за додавання суми до балансу.
//      * Приймає суму транзакції.
//      * Викликає createTransaction для створення об'єкта транзакції
//      * після чого додає його до історії транзакцій
//      */
//     deposit(amount) {
//       this.balance += amount;
//       const transaction = this.createTransaction(amount, Transaction.DEPOSIT);
//       this.transactions.push(transaction);
//     },

//     /*
//      * Метод, що відповідає за зняття суми з балансу.
//      * Приймає суму транзакції.
//      * Викликає createTransaction для створення об'єкта транзакції
//      * після чого додає його до історії транзакцій.
//      *
//      * Якщо amount більше ніж поточний баланс, виводь повідомлення
//      * про те, що зняття такої суми не можливе, недостатньо коштів.
//      */
//     withdraw(amount) {
//       if (this.balance < amount) {
//         console.log('зняття такої суми не можливе, недостатньо коштів');
//         return;
//       }

//       this.balance -= amount;
//       const transaction = this.createTransaction(amount, Transaction.WITHDRAW);
//       this.transactions.push(transaction);
//     },

//     /*
//      * Метод повертає поточний баланс
//      */
//     getBalance() {
//       return this.balance;
//     },

//     /*
//      * Метод шукає та повертає об'єкт транзакції по id
//      */
//     getTransactionDetails(id) {
//       for (const item of this.transactions) {
//         if (item.id === id) {
//           return item;
//         }
//       }

//       return 'Not found';
//     },

//     /*
//      * Метод повертає кількість коштів
//      * певного типу транзакції з усієї історії транзакцій
//      */
//     getTransactionTotal(type) {
//       let sum = 0;

//       for (const transaction of this.transactions) {
//         if (transaction.type === type) {
//           sum += transaction.amount;
//         }
//       }

//       return sum;
//     },
//   };

//   // Додані перевірки
//   account.deposit(100);
//   account.withdraw(25);
//   account.withdraw(200);
//   console.log(account.getBalance()); // 75
//   console.log(account.getTransactionDetails(25)); // зняття 25
//   console.log(account.getTransactionDetails(999)); // Not found
//   console.log(account.getTransactionTotal(Transaction.DEPOSIT)); // 100
//   console.log(account.getTransactionTotal(Transaction.WITHDRAW)); // 25
// }
